// Deep course "english", coverage units: reading a poem and a play, visual literacy, other text types,
// writing a personal recount and a narrative. The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

// ───────────────────────── read and answer: poems and a play ─────────────────────────

const U1: Unit = {
  id: 'english-read-poems-play',
  title: B('Lees en beantwoord: gedigte en ŉ toneelstuk', 'Read and answer: poems and a play'),
  blurb: B('Twee gedigte en ŉ toneeltjie: beeldspraak, stemming en wie praat.', 'Two poems and a short play scene: imagery, mood, tone and who is speaking.'),
  pic: 'performing-arts',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 3, 'Reading a poem: rhyme, rhythm and imagery'),
    cap('R', 5, 3, 'Reading drama: characters, stage directions and mood'),
    cap('R', 6, 4, 'Reading and responding critically to a poem'),
  ],
  pages: [
    pg(
      'Poem 1: After the rain',
      `After the rain, the Karoo\nWakes up wearing yellow and blue.\nDaisies open like tiny suns,\nAnd the ants set off on their morning runs.\nThe koppie sighs, the stream sings,\nAnd the whole wide veld stretches its wings.\n\nRead it twice. First for the pictures, then for the sounds: look at the rhymes (Karoo and blue, suns and runs, sings and wings) and the figures of speech.`,
      { pic: 'sunflower' },
    ),
    pg(
      'Poem 2: Gogo\'s hands',
      `Gogo's hands are map-brown and wrinkled,\nroads and rivers drawn in skin.\nThey knead the dough on Sunday mornings,\nthey braid my hair on Friday nights,\nthey wave goodbye from the gate\nlong after the taxi has turned the corner.\n\nThis poem does not rhyme. Ask: who is speaking? What is the poet remembering? What does the last line tell us about Gogo's feelings?`,
      { pic: 'raised-hand' },
    ),
    pg(
      'Play: The missing lunchbox',
      `Characters: THABO, a Grade 5 boy; NALEDI, his friend; MS DUBE, their teacher.\nSetting: a classroom at break time.\n\n(THABO searches in his bag, frowning.)\nTHABO: It's gone! My lunchbox is gone!\nNALEDI: (calmly) Did you leave it at home?\nTHABO: (shouting) No! Mama packed it this morning. I saw her.\n(MS DUBE enters, carrying a bright blue lunchbox.)\nMS DUBE: Is this what you are looking for, Thabo?\nTHABO: (embarrassed) Yes, Ma'am. Where was it?\nMS DUBE: On the bus seat. You left it there.\n(NALEDI giggles. THABO laughs too.)`,
      { pic: 'school-backpack' },
    ),
  ],
  asks: [
    k(1, 'Poem 1: Which word rhymes with "Karoo"?', 'blue', ['suns', 'runs', 'sings'], 'Karoo and blue end with the same /oo/ sound.'),
    k(1, 'Poem 1: What do the daisies look like?', 'Tiny suns', ['Bright blue stars', 'Small yellow cars', 'Tall green trees'], 'The poet says "Daisies open like tiny suns".'),
    k(1, 'Poem 2: Who does the speaker remember?', 'Gogo, a grandmother', ['A mother in town', 'A teacher at school', 'A taxi driver'], 'The title and the first line name Gogo.'),
    k(1, 'Play: Who has lost a lunchbox?', 'Thabo', ['Naledi', 'Ms Dube', 'Mama'], 'Thabo says "My lunchbox is gone!"'),
    k(2, 'Poem 1: "Daisies open like tiny suns" is a...', 'simile', ['metaphor', 'refrain', 'rhyme scheme'], 'It uses the word "like" to compare daisies and suns.'),
    k(2, 'Poem 1: "The koppie sighs, the stream sings" is an example of...', 'personification', ['onomatopoeia and rhyme', 'alliteration', 'a question'], 'A hill sighs and a stream sings: human actions.'),
    k(2, 'Poem 1: Which words rhyme in the last two lines?', 'sings and wings', ['stream and veld', 'koppie and stream', 'whole and wide'], 'Sings and wings share the same ending sound.'),
    k(2, 'Poem 2: Does the poem rhyme?', 'No, it is free verse', ['Yes, in couplets AABB', 'Yes, with a refrain', 'Yes, in every line'], 'The lines have no regular rhyme pattern.'),
    k(2, 'Play: What does the stage direction "(calmly)" tell the actor?', 'To speak in a quiet, relaxed way', ['To shout at the other character', 'To leave the stage at once', 'To speak much more slowly than normal'], 'Stage directions in brackets show how to speak or move.'),
    k(2, 'Play: Where did Ms Dube find the lunchbox?', 'On the bus seat', ['In Naledi\'s bag', 'On her teacher\'s desk', 'At Thabo\'s home'], 'She says "On the bus seat. You left it there."'),
    k(3, 'Poem 1: What is the mood of "After the rain"?', 'Fresh, cheerful and full of life', ['Dark and fearful from beginning to end', 'Slow and sad', 'Angry and tense'], 'Flowers, singing streams and stretching wings make a happy mood.'),
    k(3, 'Poem 1: "the whole wide veld stretches its wings". Which idea does this give about the veld?', 'It seems to come alive and wake up', ['It is about to fly away to the mountains', 'It is dry and silent for the whole year', 'It is made of birds and feathers'], 'Personification shows the land waking after rain.'),
    k(3, 'Poem 2: "Gogo\'s hands are map-brown and wrinkled, roads and rivers drawn in skin." What does the metaphor suggest?', 'Her wrinkles look like lines on a map and show a long life', ['Her hands are covered in drawings of a map and she draws them', 'She works as a map maker in the city', 'Her hands are always dirty from the road'], 'Wrinkles are compared to roads and rivers on a map.'),
    k(3, 'Poem 2: Which activity does Gogo do on Friday nights?', 'She braids the speaker\'s hair', ['She kneads the dough', 'She waves from the gate every Sunday morning', 'She travels by taxi'], 'The poem says "they braid my hair on Friday nights".'),
    k(3, 'Play: Which stage direction shows Thabo is worried and upset at first?', '(shouting)', ['(calmly)', '(embarrassed)', '(giggles)'], 'Thabo shouts when he cannot find the lunchbox. Calmly belongs to Naledi.'),
    k(4, 'Poem 2: What does the last image, "wave goodbye from the gate long after the taxi has turned the corner", tell us?', 'Gogo loves the speaker and watches until the taxi is out of sight', ['Gogo is angry that the taxi is late', 'Gogo is going to take a taxi herself', 'The speaker has forgotten to say goodbye and Gogo is waiting for her'], 'Waving long after the taxi has gone shows deep love.'),
    k(4, 'Poem 2: What is the tone of the poem?', 'Warm and loving', ['Cold and bitter', 'Silly and teasing', 'Cross and impatient'], 'The remembered details of care create a warm, affectionate tone.'),
    k(4, 'Play: Why does Naledi giggle at the end?', 'It is funny that Thabo had left the lunchbox on the bus', ['She hid the lunchbox for a joke on Thabo and then pretended it was lost', 'She is laughing at Ms Dube\'s dress', 'She wants to eat the lunch herself'], 'The problem turns out to be Thabo\'s own mistake.'),
    k(4, 'Play: Why does the writer put "(embarrassed)" before Thabo\'s line "Yes, Ma\'am"?', 'He feels silly now that he knows he left it himself', ['He has seen the lunchbox before', 'He is afraid of the teacher\'s dog', 'He forgot his own name for a moment when the teacher walked in'], 'The stage direction shows his feelings.'),
    k(4, 'Compare the two poems. Which statement is true?', 'Poem 1 rhymes and is about nature; Poem 2 is free verse about a person', ['Both poems rhyme in every line', 'Both poems are about a taxi', 'Poem 2 has a refrain; Poem 1 does not and neither one has a rhyme in any line of it'], 'Poem 1 has AABBCC rhymes about the Karoo; Poem 2 does not rhyme and is about Gogo.'),
    k(5, 'Poem 1 has a rhyme scheme of AABBCC. Which choice shows the pattern in the first four lines?', 'Karoo/blue, suns/runs', ['Karoo/suns, blue/runs', 'Karoo/runs, blue/suns', 'blue/suns, Karoo/runs'], 'Lines 1 and 2 rhyme, then lines 3 and 4 rhyme: couplets.'),
    k(5, 'Why did the poet of Poem 2 choose free verse rather than rhyme?', 'A quiet, personal memory suits the natural speech of free verse', ['Free verse is the only form that can be about families for all time', 'Rhymed poems cannot describe hands or hair', 'The poet did not know any rhyming words'], 'The form fits the intimate memory and gentle voice.'),
    k(5, 'In the play, what does the contrast between Thabo shouting at first and laughing at the end show?', 'He moves from panic to relief and amusement once the problem is solved', ['He is a bad-tempered boy who never laughs and always shouts at his friends', 'He is pretending all the time', 'He does not care about his lunch'], 'His mood changes as the situation turns out funny.'),
    k(5, 'What is the main difference between reading a poem and reading a play script?', 'A script is meant to be performed and has stage directions; a poem relies on sound and imagery', ['A play script rhymes and a poem does not have to rhyme in every line, and a play script has no characters at all', 'A play is always shorter than a poem', 'A poem has characters while a play never does'], 'Scripts use names, dialogue and stage directions for actors.'),
  ],
};

// ───────────────────────── visual literacy ─────────────────────────

const POSTER = `
<rect x="40" y="10" width="320" height="280" rx="10" fill="#fff8e1" ${S}/>
<rect x="60" y="25" width="280" height="45" rx="6" fill="#ffc48a" ${S}/>
<rect x="80" y="82" width="240" height="110" rx="8" fill="#cfe8f7" ${S}/>
<circle cx="150" cy="125" r="22" fill="#fff0a8" ${S}/>
<path d="M95 185 L160 130 L220 175 L260 145 L310 185 Z" fill="#d5ecc2" ${S}/>
<path d="M80 205 h240" fill="none" ${S}/>
<path d="M90 225 h220 M90 242 h170" fill="none" ${S}/>
<rect x="270" y="252" width="60" height="28" rx="6" fill="#f6c6d4" ${S}/>
`;

const U2: Unit = {
  id: 'english-visual-literacy',
  title: B('Visuele geletterdheid', 'Visual literacy: photographs, layout and design'),
  blurb: B('Lees ŉ foto, ŉ plakkaat en ŉ bladsy: lettertipes, kleur en uitleg.', 'Read a photo, a poster and a page: fonts, colour, layout and what the designer wants you to feel.'),
  pic: 'framed-picture',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 4, 'Visual literacy: photographs, posters and layout'),
    cap('R', 5, 0, 'Visual literacy: effect of layout and design (fonts, headings, captions, images)'),
    cap('R', 6, 3, 'Visual texts: writing and designing visual texts'),
  ],
  pages: [
    pg(
      'Reading a photograph',
      `A photograph is not just "what was there". The photographer chooses what to include, from where, and when.\n\nClose-up: shows detail and feeling, such as a tear on a cheek.\nLong shot: shows the whole scene and the setting, such as a lone hiker on a huge mountain.\nLow angle (looking up): makes a person or building look big and powerful.\nHigh angle (looking down): makes a person look small.\n\nA caption (the words under a photo) tells who, where and when. Always read it. The same photo with a different caption can mean something different.`,
      { pic: 'camera' },
    ),
    pg(
      'Parts of a poster',
      `Designers arrange a poster so that your eye travels in a planned order. Tap the parts to see them.\n\nThe headline catches attention first. The picture supports the message. The text gives the details: what, where, when. The logo shows who is behind the poster. White space (empty space) gives the eye a rest and makes the important things stand out.`,
      {
        pic: 'framed-picture',
        diagram: dg(POSTER, [
          ['head', 200, 47, 'Headline', 'Big, bold and short. It must catch the eye from far away.'],
          ['pic', 200, 137, 'Main picture', 'The image that supports the message and makes people feel something.'],
          ['rule', 200, 205, 'Divider line', 'A line separates the picture from the details, making the layout tidy.'],
          ['text', 200, 232, 'Details', 'Smaller text with the facts: place, date and time, and how to take part.'],
          ['logo', 300, 266, 'Logo', 'A small symbol or name showing who made the poster.'],
        ]),
      },
    ),
    pg(
      'Fonts, colour and size',
      `The look of the words matters as much as the words themselves.\n\nFont (typeface): rounded, friendly letters suit a children's party; plain, strong capitals suit a safety warning; fancy curly letters suit a wedding.\nSize: bigger means more important. The headline is the largest.\nColour: red can mean danger or excitement; green suggests nature or "go"; blue is calm and trustworthy; yellow grabs attention.\nBold or italics: bold stresses a word; italics may show a title or a whisper.\n\nToo many fonts and colours make a page messy and hard to read.`,
      { pic: 'artist-palette' },
    ),
    pg(
      'Words and pictures together',
      `Texts often combine words and pictures: a news page with a photo and caption, a map with a key, a chart, an advert.\n\nAsk three questions about any visual text.\n1. Who made it and why? (audience and purpose)\n2. What is shown, and what is left out?\n3. How do the choices (picture, colour, words) try to make me feel or act?\n\nFor example, a picture of a smiling family beside a bottle of cooldrink wants you to link the drink with happiness. Your job is to notice, and then decide for yourself.`,
      { pic: 'eyes' },
    ),
  ],
  asks: [
    k(1, 'What are the words under a photograph called?', 'A caption', ['A headline', 'A logo', 'A slogan'], 'A caption tells you what the photo shows.'),
    k(1, 'Which part of a poster is usually the biggest?', 'The headline', ['The date at the bottom', 'The small print', 'The page number'], 'The headline catches attention, so it is large.'),
    k(1, 'A logo shows...', 'who made or owns the poster', ['where the sun sets in the picture', 'what time the event ends', 'how many people are in the photo'], 'A logo is a small sign of the maker or organisation.'),
    k(1, 'Which colour is often used to show danger?', 'Red', ['Green', 'Blue', 'Pink'], 'Red is a common warning colour.'),
    k(2, 'A photograph looking UP at a tall building makes it look...', 'big and powerful', ['small and weak', 'broken and old', 'far away and blurry'], 'A low camera angle makes a subject seem strong.'),
    k(2, 'What does a close-up shot show best?', 'Detail and feelings', ['The whole landscape', 'Many people at once', 'A distant mountain range'], 'Close-ups show faces, details and emotions.'),
    k(2, 'What is "white space" on a poster?', 'Empty space that gives the eye a rest', ['A place for the logo only', 'The white part of the headline', 'Space that is always used for adverts'], 'White space makes important things easier to notice.'),
    k(2, 'Why is the headline of a poster in large, bold letters?', 'So that it catches the eye from far away', ['To save space on the page', 'To hide the other words', 'Because it is the least important part of the poster'], 'It must be seen quickly.'),
    k(2, 'Which font would suit a warning sign best?', 'Plain, strong capital letters', ['Curly, decorative letters in a pale colour', 'Very small, light letters', 'Bubbly letters in pink'], 'A warning must be clear and serious.'),
    k(2, 'What do the details on a poster usually tell you?', 'Place, date, time and how to take part', ['The favourite food of the designer and the price of paper', 'The weather forecast for next week', 'The history of printing'], 'The details are the practical facts.'),
    k(3, 'A photograph shows a lone hiker very small beside a huge mountain. What does a long shot like this show well?', 'The setting and how big it is compared to the person', ['Every thought the hiker has', 'The names of the plants nearby and the colour of the sky', 'The time on the hiker\'s watch'], 'A long shot shows the whole scene.'),
    k(3, 'Which of these is the best use of colour on a poster for a beach clean-up?', 'Blue and green, to remind us of the sea and nature', ['Black and dark grey to show danger', 'Bright red text on a bright pink background with tiny letters', 'Many different colours in every line'], 'Colour should suit the topic and still be readable.'),
    k(3, 'A newspaper photo of a queue of people is captioned "Voters wait patiently in the sun". What does the caption add?', 'Who the people are, what they are doing and how they feel', ['The name of the photographer and the camera that he used for it', 'The price of the newspaper', 'The page number of the story'], 'Captions explain who, what and sometimes why.'),
    k(3, 'Which choice makes a poster messy and hard to read?', 'Using six different fonts and clashing colours', ['Using one clear font and plenty of white space', 'Using a short headline in large letters', 'Using an image that matches the message'], 'Too many styles confuse the reader.'),
    k(3, 'A designer wants to show that a product is trustworthy and calm. Which colour is the best choice?', 'Blue', ['Bright red', 'Neon yellow', 'Black and orange stripes'], 'Blue is linked to trust and calm.'),
    k(3, 'Which is the best caption for a photograph of children planting a tree in a school garden?', 'Grade 4 learners plant a tree in the school garden on Arbor Day.', ['Some children and a tree in a school garden on a sunny day in spring somewhere.', 'A photograph taken with a camera.', 'Trees.'], 'A good caption tells who, what, where and when.'),
    k(4, 'The same photo of a crowd appears with two captions. One says "Fans celebrate". The other says "Crowd rushes the gate". What does this show?', 'A caption can change how we understand the same picture', ['The photographer used two cameras', 'The crowd was in two places', 'Photos always tell exactly the same story whatever words are used'], 'Words steer our interpretation of an image.'),
    k(4, 'An advert shows a happy family next to a cooldrink bottle. What is it trying to make you feel?', 'That the drink goes with happiness', ['That the drink is made of fruit and healthy', 'That the family is hungry', 'That the bottle is cheap'], 'The picture links the product with positive feelings.'),
    k(4, 'What question helps you spot what a visual text leaves out?', 'What is NOT shown, and why might the maker have left it out?', ['How many words are on the page? And how many colours does it use?', 'Which colour is the nicest?', 'How big is the paper?'], 'Looking for omissions is part of critical viewing.'),
    k(4, 'Which feature shows who is behind a poster?', 'The logo', ['The headline', 'The white space', 'The date'], 'Logos identify the organisation.'),
    k(4, 'A flyer for a school fair puts the date in tiny letters at the very bottom, and the headline in huge letters. What could go wrong?', 'People may miss the most useful fact', ['Nobody will see the headline', 'The fair will have no stalls', 'The flyer will be too colourful for the printer'], 'Important details must be easy to find.'),
    k(5, 'A low-angle photograph of the mayor makes her look tall and powerful. How might this affect viewers?', 'They might respect or admire her more without noticing the camera trick', ['They will think she is shy and weak', 'They will think the photo is out of focus', 'They will believe the photo was taken from above by a drone high in the sky'], 'Camera angle influences how we judge people.'),
    k(5, 'A pamphlet for a gym uses photographs only of very fit models. What is the most thoughtful question to ask?', 'Does it show all kinds of people, or a narrow idea of who exercises?', ['How big is the pamphlet? And what paper is it printed on, and is it glossy?', 'Is the paper glossy?', 'Which models are the oldest?'], 'It asks about stereotypes and what is left out.'),
    k(5, 'Why is it a good idea to check who made a poster and why?', 'Their purpose (to sell, inform or persuade) shapes what is shown and hidden', ['Every poster tells the whole truth about the topic and nothing is ever left out of a poster', 'Only government posters can be trusted fully', 'The maker never affects the message'], 'Knowing purpose and audience helps you judge a visual text.'),
  ],
};

// ───────────────────────── other text types ─────────────────────────

const U3: Unit = {
  id: 'english-text-types-media',
  title: B('Meer teksvorme', 'More text types: magazine articles, interviews, brochures and editorials'),
  blurb: B('Tydskrifartikels, onderhoude, brosjures en hoofartikels: hoe lyk hulle?', 'Magazine articles, interviews, brochures and editorials: what they look like and what they do.'),
  pic: 'newspaper',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 4, 'Reading newspaper and magazine articles'),
    cap('W', 5, 0, 'Writing text types: magazine article, written interview, brochure'),
    cap('W', 6, 0, 'Writing text types: editorials, columns and written interviews'),
  ],
  pages: [
    pg(
      'Magazine articles',
      `A magazine article is different from a news report. A news report gives the facts in a neutral way, with the most important first. A magazine article can be more personal and descriptive, and it aims to interest and entertain as well as inform.\n\nFeatures:\n- a catchy heading, often a pun or question ("Bee-lieve it!")\n- an interesting opening that pulls the reader in\n- a friendly style that speaks to the reader ("you")\n- vivid description and emotive words\n- rhetorical questions ("Have you ever wondered why...?")\n- sub-headings, photographs and captions.`,
      { pic: 'newspaper' },
    ),
    pg(
      'Interviews',
      `An interview is a conversation in which one person (the interviewer) asks questions and another (the interviewee) answers. A written interview shows it as questions and answers, often with a short introduction.\n\nIntroduction: who the person is and why they are interesting.\nQ: Who started your football club?\nA: I did. We began with five children and one ball in 2018.\n\nGood questions are open: they begin with how, why, what or tell me about and need more than "yes" or "no". Closed questions get one-word answers ("Do you like football?"). Quote the person's own words in quotation marks when you report what they said.`,
      { pic: 'microphone' },
    ),
    pg(
      'Brochures and editorials',
      `A brochure is a folded leaflet that informs and persuades, for example about a nature reserve or a school. It has a clear heading, short sections with sub-headings, bullet points, attractive pictures, and contact details (address, phone, website). It uses a mix of facts and persuasive words ("a unique experience").\n\nAn editorial is the opinion of the newspaper itself, usually on the editorial page. It argues for or against something in the news, such as a new road or load-shedding, using facts, reasons and a formal tone. It is different from a news report, which keeps opinions out, and a letter to the editor, which is written by a reader.`,
      { pic: 'scroll' },
    ),
    pg(
      'Which text type?',
      `Think about purpose and audience.\n\n"Spend a weekend among the giraffes: guided drives, cosy chalets and the best stars in the Karoo. Call 012 555 0100 to book." (a brochure: persuades and gives contact details)\n\n"Our town needs a library, and the council must build it now. The evidence is clear: reading marks fall when books are out of reach." (an editorial: argues a view)\n\n"Did you know that an octopus has three hearts? Read on to meet the clever creature that opens jars." (a magazine article opening: friendly, curious, rhetorical question)\n\n"Q: What is your favourite subject? A: Maths, because it is like a puzzle." (a written interview)`,
      { pic: 'light-bulb' },
    ),
  ],
  asks: [
    k(1, 'Which of these is written as questions and answers?', 'An interview', ['A brochure', 'An editorial', 'A diary entry'], 'An interview is shown as Q and A.'),
    k(1, 'What do we call the newspaper\'s own opinion piece?', 'An editorial', ['A brochure', 'An interview', 'A caption'], 'An editorial gives the paper\'s view.'),
    k(1, 'A folded leaflet about a nature reserve with pictures and contact details is a...', 'brochure', ['news report', 'diary entry', 'riddle'], 'Brochures inform and persuade.'),
    k(1, 'Which question is an open question?', 'Why did you start the club?', ['Do you like football?', 'Is it Saturday today? Is it raining?', 'Are you ten years old?'], 'Open questions begin with why, how or what and need a longer answer.'),
    k(2, 'Which feature is typical of a magazine article but NOT of a hard news report?', 'A personal, friendly style that speaks to the reader', ['The most important facts first in the very first lines', 'A neutral tone with no opinion', 'The who, what, where and when in the first lines'], 'Magazine articles can be chatty and descriptive.'),
    k(2, 'What is a rhetorical question?', 'A question asked for effect, not for an answer', ['A question that has only one right answer by the teacher', 'A question written in a test', 'A question asked to a teacher'], 'Writers ask them to make readers think.'),
    k(2, 'What belongs at the start of a written interview?', 'A short introduction about the person', ['A list of all the answers that the person gave', 'The price of the magazine', 'A weather forecast'], 'The introduction says who the person is and why they matter.'),
    k(2, 'A brochure for a school usually includes...', 'sections with sub-headings and contact details', ['a long, unbroken story with no pictures and no headings', 'a poem of eight verses', 'a set of exam questions'], 'Short sections and contact details make it easy to use.'),
    k(2, 'In an editorial, the writer mostly...', 'argues for or against something in the news', ['describes a recipe in steps', 'tells a story about a hero', 'lists names for a school register every single day'], 'An editorial states and defends an opinion.'),
    k(2, 'Which heading suits a magazine article about bees?', 'Bee-lieve it: the buzz about honey', ['Bees: a report of the Department of Agriculture', 'Form for ordering honey', 'Rules for keeping bees in towns'], 'A pun gives a catchy magazine heading.'),
    k(3, 'Which of these is the best opening for a magazine article about penguins?', 'Imagine waddling down to the sea every morning in a tuxedo.', ['Penguins are birds of the family Spheniscidae. and its relatives', 'Chapter one: Introduction to the penguin.', 'This is a report on seabirds.'], 'It pulls the reader in with imagery and a direct address.'),
    k(3, 'Which is a closed question?', 'Did you win the match?', ['How did you feel after the match?', 'Tell me about the best moment.', 'Why do you enjoy playing?'], 'It can be answered with just yes or no.'),
    k(3, 'A writer reports: Sipho said, "We began with one ball." Why does she use quotation marks?', 'They show Sipho\'s exact words', ['They show the sentence is a question', 'They show the sentence is false', 'They show the sentence is a title'], 'Quotation marks mark the words that someone actually said.'),
    k(3, 'The text "Spend a weekend among giraffes. Call 012 555 0100 to book." is mainly meant to...', 'persuade people to book a stay', ['teach a school lesson', 'describe a character in a story', 'report yesterday\'s news'], 'It uses persuasive language and gives contact details.'),
    k(3, 'Which text type most likely contains the phrase "the council must act now"?', 'An editorial', ['A recipe', 'A diary entry', 'A weather report'], 'An editorial argues and urges action.'),
    k(3, 'Which is the best heading for a brochure about a game reserve?', 'Discover the Wild Side of the Lowveld', ['Annual report of the department of nature conservation, volume two', 'Why I think wild animals should stay at home', 'Rules'], 'A brochure heading is short, inviting and persuasive.'),
    k(4, 'How is an editorial different from a letter to the editor?', 'The editorial is the newspaper\'s view; the letter is a reader\'s view', ['The editorial is a poem; the letter is a recipe', 'The editorial is never about news; the letter always is and it has no opinion', 'There is no difference between them'], 'Editorials come from the paper; letters come from readers.'),
    k(4, 'Why might a brochure use bullet points?', 'They make short facts quick to scan', ['They make the brochure harder to read', 'They replace all the headings', 'They are required in every poem'], 'Bullets help readers find information quickly.'),
    k(4, 'A magazine article says "It was the best pizza I have ever eaten." Which feature is this?', 'A personal opinion in a personal style', ['A neutral fact for a news report with no quotes', 'A quote from an official', 'A sub-heading'], 'Magazine articles may include the writer\'s views.'),
    k(4, 'Which pair of questions would get the most interesting answers from a young footballer?', 'What is your favourite memory? How do you train?', ['Do you like it? Is it fun?', 'Are you tall? Are you tired? Are you hungry or thirsty?', 'Did you play? Did you lose?'], 'Open questions invite detailed answers.'),
    k(4, 'Which text type is "Q: Why do you collect stamps? A: Each one is a tiny picture of a place."?', 'A written interview', ['A brochure', 'An editorial', 'A news report of the match'], 'The Q and A form is the sign of a written interview.'),
    k(5, 'An editorial says: "Everyone knows that cars are the only way to travel." What should a critical reader notice?', 'It is a sweeping claim without evidence', ['It is an exact fact with a source from a book', 'It is an interview question', 'It is a caption for a photo'], '"Everyone knows" and "only" signal an unsupported claim.'),
    k(5, 'A tourism brochure shows only sunny days. What might a careful reader ask?', 'What is the weather like in other seasons, and what has been left out?', ['How many words are in the brochure? And how many pictures does it have?', 'Which font is the nicest?', 'How large is the page?'], 'Brochures promote a place, so they may leave out less attractive facts.'),
    k(5, 'A learner must write about a visit to the museum for a children\'s magazine. Which plan fits best?', 'A lively title, a personal opening, vivid detail and a question to finish', ['A dry list of dates and a table of numbers', 'A serious argument against building museums and a list of the town councillors', 'A set of numbered instructions'], 'Magazine articles are descriptive, personal and lively.'),
  ],
};

// ───────────────────────── write a personal recount ─────────────────────────

const U4: Unit = {
  id: 'english-write-recount',
  title: B('Persoonlike navertelling skryf', 'Writing a personal recount'),
  blurb: B('Vertel van jou dag in die regte volgorde met goeie tydwoorde.', 'Tell what happened to you in the right order: orientation, events and time words.'),
  pic: 'memo',
  ages: ['6-8', '9-11'],
  caps: [
    cap('W', 4, 1, 'Writing a personal recount using a frame'),
    cap('W', 5, 0, 'Writing a recount: orientation, events in order, reorientation'),
    cap('L', 4, 1, 'Time connectives and the past tense in a recount'),
  ],
  pages: [
    pg(
      'What is a recount?',
      `A personal recount tells about something that happened to you, in the order in which it happened. It is told in the first person (I, we) and in the past tense.\n\nIt has three parts:\n1. Orientation: set the scene. Who? Where? When?\n2. Events: what happened, step by step, in order, with some detail.\n3. Reorientation (ending): a closing comment or feeling about it.\n\nExample orientation: "Last Saturday, my cousin Lerato and I went to Muizenberg beach."`,
      { pic: 'memo' },
    ),
    pg(
      'Time words keep the order',
      `Time connectives show the order of events and make your recount flow.\n\nFirst, ... Then ... Next, ... After that, ... Later, ... Meanwhile, ... At last, ... Finally, ...\nEarly that morning, ... Soon afterwards, ... By lunchtime, ...\n\nStart different sentences with different time words so that it does not sound like a list.\n\nDo not mix up tenses: "We walked to the shop and bought bread" (past, past). Not: "We walk to the shop and bought bread."\n\nAdd detail with adjectives and feelings: not just "We went on a bus," but "We squashed onto a crowded, noisy bus."`,
      { pic: 'alarm-clock' },
    ),
    pg(
      'A model recount',
      `My first swim in the sea\n\nLast December, my family went to Gqeberha for a holiday. It was my first time at the sea.\n\nEarly on Saturday morning, we carried towels and a cooler box down to the beach. First, I dipped my toes in the cold water and squealed. Then Papa held my hand while a wave rolled in and splashed my knees. After that, I swam a few strokes on my own. Later, we ate sandwiches and watched dolphins jumping beyond the waves.\n\nAt last it was time to go home. I was tired, salty and happy, and I could not wait to come back.`,
      { pic: 'beach-with-umbrella' },
    ),
  ],
  asks: [
    k(1, 'Which person is used in a personal recount?', 'First person (I, we)', ['Second person (you)', 'Third person (he, she)', 'No person at all'], 'A personal recount tells what happened to the writer.'),
    k(1, 'Which tense is used in a recount?', 'Past tense', ['Future tense', 'Present tense', 'Command form'], 'The events have already happened.'),
    k(1, 'What are the three parts of a recount?', 'Orientation, events, reorientation', ['Title, chorus, verse', 'Question, answer, quote and a conclusion', 'Problem, cause, effect'], 'Orientation sets the scene, events tell what happened, and reorientation closes.'),
    k(1, 'Which of these is a time word?', 'Afterwards', ['Because', 'Beautifully', 'Banana'], 'Afterwards shows when something happened.'),
    k(2, 'What belongs in the orientation?', 'Who, where and when', ['The ending and a feeling', 'All of the events', 'A list of rules'], 'The orientation introduces the scene.'),
    k(2, 'Which sentence is the best orientation?', 'Last Saturday, my cousin and I went to Muizenberg beach.', ['We ate sandwiches and watched the dolphins. Then we went home.', 'I was tired and happy at the end.', 'Then it began to rain heavily.'], 'It tells when, who and where.'),
    k(2, 'Which time connective best fills the gap? "___, we packed the cooler box. Then we left."', 'First', ['Finally', 'Because', 'However'], 'First opens a sequence of events.'),
    k(2, 'Which sentence is in the correct tense for a recount?', 'We climbed the hill and rested at the top.', ['We climb the hill and rest at the top. every day', 'We will climb the hill and rest.', 'Climb the hill and rest at the top.'], 'A recount uses the past tense.'),
    k(2, 'What does the reorientation do?', 'It closes the recount with a comment or a feeling', ['It introduces the characters and tells the reader where it is', 'It tells the first event', 'It gives the steps to follow'], 'The ending wraps up the recount.'),
    k(2, 'Which ending is the best reorientation for a day at the dam?', 'I was tired but happy, and I hope we go again soon.', ['First we put up the tent.', 'Who was there? My brother and I. We went to the dam.', 'Please bring a hat and water.'], 'It closes with a personal feeling.'),
    k(3, 'Which set of sentences is in the correct order?', 'We arrived early. Then we put up our tent. Later, we made a fire.', ['Later, we made a fire. We arrived early. Then we put up our tent.', 'Then we put up our tent. Later, we made a fire. We arrived early.', 'We arrived early. Later, we made a fire. Then we put up our tent.'], 'The time words and logic give arrive, tent, fire.'),
    k(3, 'Which sentence mixes up the tenses?', 'We walk to the shop and bought bread.', ['We walked to the shop and bought bread.', 'We walked to the shop and then sat down.', 'We went to the shop and bought bread.'], 'Walk is present while bought is past: the verbs must match.'),
    k(3, 'Which version adds the best detail?', 'We squashed onto a crowded, noisy bus.', ['We went on a bus. to town in the afternoon', 'We were on a bus.', 'There was a bus.'], 'Adjectives and verbs bring the scene to life.'),
    k(3, 'Why should you start sentences with different time words?', 'So the recount flows and does not sound like a list', ['So that the recount has more commas', 'So that every sentence has to be longer than the one before', 'So that the ending is not needed'], 'Variety helps the reader.'),
    k(3, 'Which word shows two things happening at the same time?', 'Meanwhile', ['Afterwards', 'First', 'Next'], 'Meanwhile joins events that happen together.'),
    k(4, 'In the model recount, which sentence is the orientation?', 'Last December, my family went to Gqeberha for a holiday.', ['At last it was time to go home.', 'Then Papa held my hand while a wave rolled in. It was cold.', 'I was tired, salty and happy.'], 'It tells when, who and where.'),
    k(4, 'In the model recount, which words are time connectives?', 'Early on Saturday morning, First, Then, After that, Later, At last', ['Salty, happy, tired, cold', 'Towels, cooler box, sandwiches and a beach umbrella, bucket and spade', 'Dolphins, waves, beach, Papa'], 'These phrases signal the order of events.'),
    k(4, 'A learner writes "I went to the park. I played. I went home." What advice would improve this?', 'Add detail and time words, for example "After lunch, I raced my brother."', ['Take out all the verbs', 'Write it all in the present tense, and make every sentence much shorter than before', 'Put the ending first'], 'More detail and varied connectives make a recount better.'),
    k(4, 'Which of these does NOT belong in a personal recount?', 'A set of numbered instructions for the reader', ['A feeling about what happened', 'The time and place where the events took place', 'The order of events'], 'Instructions belong to a procedure, not a recount.'),
    k(4, 'Which sentence describes a feeling well?', 'My heart pounded as I stepped onto the diving board.', ['I was on the diving board. It was a high board at the pool.', 'There was a diving board.', 'The diving board was wet.'], 'It shows the feeling through action and body language.'),
    k(5, 'Choose the best first sentence for a recount of a school trip to the Kruger Park.', 'On Friday, our Grade 5 class set off before sunrise for the Kruger Park.', ['The Kruger National Park is large. It is a very large reserve in the north of South Africa.', 'Elephants eat grass and leaves.', 'There are rules at a game reserve.'], 'It has who, when, where and gets the story moving.'),
    k(5, 'A writer finishes her recount: "That was the best day of the holidays, and I will never forget the sound of the waves." Why is this a good ending?', 'It gives a personal comment and a closing feeling', ['It adds ten new events', 'It changes the tense to the future of the whole recount', 'It switches to the third person'], 'A good reorientation reflects on the event.'),
    k(5, 'Which sentence uses a time connective AND a vivid verb?', 'After lunch, we scrambled up the rocky path.', ['We went up the path.', 'There was a path with rocks. It was a long way to the top.', 'The path was long.'], 'After lunch is the connective, and scrambled is vivid.'),
    k(5, 'Why is the first person used in a personal recount?', 'Because the writer is telling what happened to herself', ['Because the third person is not allowed', 'Because it is shorter than the past tense', 'Because the reader is the main character of the whole story'], 'A personal recount is told from the writer\'s own experience.'),
  ],
};

// ───────────────────────── write a narrative ─────────────────────────

const U5: Unit = {
  id: 'english-write-narrative',
  title: B('ŉ Verhalende opstel skryf', 'Writing a narrative: openings, problems and endings'),
  blurb: B('Beplan jou storie, begin met ŉ haak en eindig goed.', 'Plan your story, begin with a hook, build a problem and end well.'),
  pic: 'writing-hand',
  ages: ['9-11'],
  caps: [
    cap('W', 4, 1, 'Writing a narrative essay: beginning, middle and ending'),
    cap('W', 5, 3, 'Writing a story: planning, drafting and character descriptions'),
    cap('W', 6, 2, 'Writing a short story: orientation, complication, resolution'),
  ],
  pages: [
    pg(
      'Plan before you write',
      `A narrative essay is a made-up or true story. Good stories are planned. A simple plan has five boxes:\n\n1. Characters and setting (who and where)\n2. The problem (complication): what goes wrong?\n3. What the characters try (events that build up)\n4. The turning point and solution (resolution)\n5. The ending: how things end or what changed.\n\nCAPS essay lengths: about 100-120 words in Grade 4, 120-140 in Grade 5 and 140-150 in Grade 6, so choose ONE problem and keep the story small.`,
      { pic: 'memo' },
    ),
    pg(
      'Openings and endings',
      `The first sentence must make a reader want to continue. Some ways to open:\n\nAction: "The taxi shot past without stopping, and Zodwa was left standing in the rain."\nDialogue: "Don't touch that button!" shouted Dumi.\nSetting: "The old house on the hill had not had a visitor for forty years."\nQuestion: "Have you ever been so scared that you could not even scream?"\n\nAvoid weak starts such as "One day I woke up." For the ending, solve the problem and show a feeling or a change. Do not end with "and it was all a dream" and do not add a new problem.`,
      { pic: 'door' },
    ),
    pg(
      'Show, do not tell',
      `Telling: "Zodwa was nervous."\nShowing: "Zodwa's hands shook as she gripped the ticket, and her mouth went dry."\n\nShowing uses actions, thoughts, senses and speech instead of just naming the feeling. Use the senses: what can you see, hear, smell, taste, touch?\n\nDialogue makes characters real. Rules: start a new line each time a new person speaks; put the spoken words in quotation marks; put the end mark inside the marks: "Come here," said Gogo. "I have a surprise."\n\nWrite in the past tense and keep to the same tense. Use paragraphs for each new stage of the story.`,
      { pic: 'speech-balloon' },
    ),
  ],
  asks: [
    k(1, 'What is the "complication" of a story?', 'The problem that the characters face', ['The title of the story', 'The place where it is set', 'The last sentence of the story that the writer wrote'], 'The complication is what goes wrong.'),
    k(1, 'What should a story\'s ending do?', 'Solve the problem and show how things changed', ['Add a brand new problem', 'Repeat the title three times', 'List the names of all the characters in the story'], 'A satisfying ending resolves the problem.'),
    k(1, 'In a plan, "setting" means...', 'where and when the story happens', ['who tells the story', 'what the characters want to do in the end', 'how the story ends'], 'Setting is place and time.'),
    k(1, 'Which of these is a weak opening for a story?', 'One day I woke up.', ['"Don\'t touch that button!" shouted Dumi.', 'The old house on the hill had no visitors for forty years.', 'The taxi shot past, leaving Zodwa in the rain.'], 'It is dull and gives no hook.'),
    k(2, 'Which sentence opens a story with action?', 'The taxi shot past without stopping, leaving Zodwa in the rain.', ['Chapter one: the weather.', 'This story is about a girl.', 'In this essay I will tell you about a taxi. that I once saw on a busy road in town'], 'Action opens with something happening right away.'),
    k(2, 'Which opening begins with dialogue?', '"Don\'t touch that button!" shouted Dumi.', ['Dumi was standing near the button. beside the door', 'Buttons are used for many things.', 'One morning Dumi walked into the shop.'], 'Dialogue opens with a character speaking.'),
    k(2, 'Which is "telling"?', 'Zodwa was nervous.', ['Zodwa\'s hands shook as she gripped the ticket.', 'Zodwa\'s mouth went dry and her knees wobbled.', 'Zodwa kept glancing at the door and biting her lip.'], 'It just names the feeling without any detail.'),
    k(2, 'Which sentence uses quotation marks correctly?', '"Come here," said Gogo.', ['"Come here, said Gogo."', 'Come here, "said Gogo."', '"Come here" said "Gogo".'], 'Only the spoken words go inside the marks, with the comma inside.'),
    k(2, 'When a new person speaks in dialogue, you should...', 'start a new line', ['use capital letters for the whole sentence', 'put the speech in brackets', 'end the paragraph with a question mark'], 'A new line shows a new speaker.'),
    k(2, 'In which tense is a story normally written?', 'Past tense', ['Future tense', 'Present continuous tense', 'Command form'], 'A narrative usually tells about past events.'),
    k(3, 'Which is the best example of "showing" that a boy was scared?', 'His knees knocked together and he could not swallow.', ['He was very, very scared.', 'He felt afraid of the dark. He did not like it at all.', 'There was fear in him.'], 'Physical reactions show fear.'),
    k(3, 'Which story plan has a clear problem and solution?', 'A girl misses the last taxi; she asks a stranger; a kind driver takes her home.', ['A girl likes taxis; she sees many; she goes to school. She likes school and has a lot of friends there.', 'A boy has a dog; the dog is brown; they live in a house.', 'A teacher marks books; the books are on the desk.'], 'The plan has a problem, an attempt and a solution.'),
    k(3, 'Why is it better to write about ONE problem in a 120-word story?', 'There is not enough space to solve many problems properly', ['Because longer stories are not allowed', 'Because one problem is always more boring for a short-story writer', 'Because readers do not like a solution'], 'A short story must stay focused.'),
    k(3, 'Which sentence uses the sense of smell?', 'The kitchen smelled of burnt toast and cinnamon.', ['The kitchen was big and clean.', 'The kitchen had a window.', 'The kitchen was at the back of the house. near the garden door'], 'Smell is one of the five senses that makes writing vivid.'),
    k(3, 'Which is a good first sentence for a story set at a dam?', 'The water was so still that Sipho could hear his own heartbeat.', ['A dam is a large area of water. and it holds a lot of fish and rain for farms', 'Sipho went to a dam.', 'This is a story about a dam.'], 'It sets a mood and draws the reader in.'),
    k(4, 'Which ending is the weakest?', 'Then I woke up and it was all just a dream.', ['Zodwa smiled; the rain had stopped and she was finally home.', 'Sipho held the fish high; he had never felt so proud.', 'The old house stood quiet again, and nobody ever went back.'], 'The "it was a dream" ending cancels everything and feels like a cheat.'),
    k(4, 'Which paragraph shows a turning point?', 'Just as hope faded, a bakkie stopped beside her and the driver called out.', ['She had a small bag and wore a blue jersey.', 'The road was long, grey and empty.', 'Her house was in a village behind the hills. Her mother and father lived there with her gran.'], 'Help arriving at the lowest moment turns the story.'),
    k(4, 'Which sentence is punctuated correctly?', '"I am coming!" shouted Neo as he ran to the gate.', ['"I am coming" shouted Neo, as he ran to the gate!', '"I am coming!" Shouted Neo as he ran to the gate.', 'I am coming! "shouted Neo" as he ran to the gate.'], 'The exclamation mark stays inside the marks and shouted begins in lower case.'),
    k(4, 'What is the main job of paragraphs in a story?', 'To show a new stage, new speaker or new time or place', ['To make every page the same length with the same number of lines', 'To keep the story under five lines', 'To end each idea with a question'], 'A new paragraph signals a change.'),
    k(4, 'A story begins "I thought the old well was empty. I was wrong." Which technique does the second sentence use?', 'It creates suspense by hinting that something will happen', ['It explains the moral of the story at the very end of the book', 'It describes the weather', 'It lists the characters'], 'A short surprising line makes the reader want more.'),
    k(5, 'Rewrite "He was angry" so that it shows the feeling.', 'He slammed the door so hard that the windows rattled.', ['He was feeling very angry about it. He could hardly think straight.', 'Anger was what he felt.', 'He had a feeling of anger.'], 'Actions show feeling.'),
    k(5, 'A learner plans: problem is a lost phone; attempts are asking friends, retracing steps; solution is finding it in the lunchbox. What might the ending show?', 'The learner learns to check her bag before panicking', ['A brand new problem with a lion', 'A long explanation of how phones work and who invented them in the past', 'A list of everything in the lunchbox'], 'A good ending shows what changed or was learnt.'),
    k(5, 'Which opening is best for a story about a girl alone at a dark bus stop?', 'The last bus had gone, and the only sound was Lindiwe\'s own breathing.', ['Lindiwe is a girl in Grade 6 and she is nice. She likes school and has a lot of friends in her class.', 'Bus stops are places where people wait.', 'Once upon a time there was a bus stop.'], 'It sets the scene, creates tension and introduces the character.'),
    k(5, 'A learner writes: "The next day Mandla did not go to school. He had an accident. His mother came. They went to hospital." What is the main weakness?', 'It lists events without detail, feelings or connection', ['It is written in the past tense throughout and uses a lot of long words', 'It has too many commas', 'It uses paragraphs'], 'It is telling, not showing, and the events are not linked.'),
  ],
};

export const UNITS_ENGLISH32: Unit[] = [U1, U2, U3, U4, U5];
