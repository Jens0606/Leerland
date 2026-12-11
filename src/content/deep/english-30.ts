// Deep course "english", coverage units 30–34 (reading strategies, context clues, text structures,
// folklore, narrative techniques). The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

// ───────────────────────── 1: reading strategies ─────────────────────────

const U1: Unit = {
  id: 'english-reading-strategies',
  title: B('Leesstrategieë', 'Reading strategies: before, during and after'),
  blurb: B('Voorspel, sien in jou kop, lees weer en sê dit in jou eie woorde.', 'Predict, picture it in your head, reread and say it in your own words: tools of a strong reader.'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 1, 'Reading process: pre-reading, reading and post-reading'),
    cap('R', 5, 0, 'Reading strategies: predicting, visualising, inferring, summarising'),
    cap('R', 6, 0, 'Reading strategies: clarifying, paraphrasing and evaluating'),
  ],
  pages: [
    pg(
      'Before you read',
      `Good readers do not just start at the first word. Before reading, they look at the clues around the text: the title, the pictures, the headings, who wrote it, where it was published and when.\n\nThen they predict: "What will this be about?" And they think about what they already know. A text called "Why the Karoo flowers after rain" makes you think of dry land, a sudden shower and tiny seeds. That is called activating prior knowledge, and it makes new facts easier to remember.\n\nYou may be right or wrong about your prediction. That is fine: checking it keeps your mind busy.`,
      { pic: 'eyes' },
    ),
    pg(
      'While you read',
      `While reading, strong readers keep checking that the text makes sense.\n\nVisualise: make a picture in your head of what the words describe.\nReread: if you lose the thread, go back and read the sentence again, slowly.\nClarify: if a word or idea is unclear, use clues around it or a dictionary.\nAsk questions: "Why did she do that? What will happen next?"\nAnnotate: underline key words and write short notes in the margin (on your own copy only).\n\nIf a passage is hard, do not give up. Slow down, reread and picture it.`,
      { pic: 'thought-balloon', fun: 'Scientists have found that people remember much more of a text when they stop now and then to ask themselves a question about it.' },
    ),
    pg(
      'After you read',
      `When you finish, check what you took in.\n\nSummarise: say the main points in a few sentences.\nParaphrase: say an idea in your own words. If the text says "The restaurant was deserted", you might say "There was nobody in the restaurant". The meaning stays the same, but the words are different.\nDraw conclusions: work out something the writer did not say directly.\nEvaluate: decide what you think. Was it believable? Was the writer fair? Did you enjoy it?\n\nParaphrasing is not copying and changing one word. You must really express the idea in new words.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Try it: Thabo and the generator',
      `Title: "The Night the Lights Went Out"\n\nWhen the load-shedding hit at six o'clock, the whole of Thabo's street fell silent. Gogo lit a candle and put it in the middle of the table. "Now we eat by candlelight," she smiled. Thabo's little sister was frightened of the dark corners, but Gogo began to tell a story about a clever hare who tricked a hungry lion. Soon the children were laughing so loudly that they did not notice when the lights came on again. "Switch them off!" begged Thabo. "The story isn't finished!"\n\nStop and ask: What does the title predict? Can you picture the candle? How would you paraphrase "Soon the children were laughing so loudly that they did not notice"?`,
      { pic: 'candle' },
    ),
  ],
  asks: [
    k(1, 'Which of these is something a reader does BEFORE reading?', 'Look at the title and pictures and predict', ['Write a short summary of all the main points', 'Decide how fair the writer was', 'Say the whole text in new words'], 'Pre-reading means getting ready: looking at clues and predicting.'),
    k(1, 'What does it mean to visualise while reading?', 'To make a picture in your head of what is described', ['To underline every word that you do not know', 'To draw a picture in the margin of the page for your teacher', 'To read the text more quickly than normal'], 'Visualising helps you understand and remember what you read.'),
    k(1, 'To paraphrase something is to...', 'say it in your own words', ['copy it out word for word', 'make it shorter by one word', 'read it again aloud'], 'A paraphrase keeps the meaning but uses new words.'),
    k(1, 'Which reading step comes AFTER reading?', 'Summarising the main points', ['Predicting from the title', 'Looking at the pictures', 'Checking the name of the author'], 'Summarising checks what you took in, so it is a post-reading step.'),
    k(2, 'You lose the thread in the middle of a paragraph. What is the best thing to do?', 'Go back and reread it slowly', ['Skip to the next paragraph quickly', 'Stop reading the text altogether', 'Guess what it says and carry on'], 'Rereading is a basic strategy for repairing understanding.'),
    k(2, 'A text is called "Why Lions Roar at Night". Which prediction is most sensible?', 'It will explain or tell a story about lions roaring', ['It will teach you how to bake a cake', 'It will describe a football match played in our town', 'It will explain how to build a bridge'], 'The title is the main clue about what the text is about.'),
    k(2, 'Which sentence is a good paraphrase of "The shop was deserted"?', 'There was nobody in the shop.', ['The shop was dessert.', 'The shop was deserted.', 'The shop was very busy all day long.'], 'It keeps the meaning in different words. The other options copy it, change the meaning, or mix up words.'),
    k(2, 'What does "annotate" mean?', 'Underline key words and make notes in the margin', ['Read a text aloud to someone else', 'Copy the text out again in your very best writing', 'Look up every word in a dictionary'], 'Annotating means marking the text and adding short notes as you read.'),
    k(2, 'What is "prior knowledge"?', 'What you already know about the topic', ['What the writer will say at the very end', 'The words in the first sentence', 'The pictures printed in the book'], 'Thinking about what you already know helps you connect with new information.'),
    k(2, 'Why do readers ask themselves questions while reading?', 'To check that they understand and to stay interested', ['To make the reading take much longer', 'To find and mark all the mistakes that the writer made', 'To avoid having to reread anything'], 'Asking questions keeps your mind active and shows you where you are confused.'),
    k(3, 'Which of these is the best paraphrase of "Soon the children were laughing so loudly that they did not notice the lights come on"?', 'The children were laughing so much that they missed the power coming back.', ['The children laughed softly while the lights stayed off.', 'The children were laughing so loudly that they did not notice the story ending.', 'The children were crying because the lights came on again.'], 'A paraphrase uses new words but keeps every part of the meaning.'),
    k(3, 'In the passage, Thabo says "Switch them off!" What can we conclude?', 'He was enjoying the story so much that he did not want light to end it.', ['He was frightened of the bright light after sitting in the dark so long.', 'He wanted to go to sleep as soon as possible.', 'He was angry that his sister was laughing.'], 'The story was not finished, so he wanted the candlelight atmosphere to continue.'),
    k(3, 'Anele reads one sentence, does not understand it, and reads on without stopping. Which strategy should she have used?', 'Clarifying: stop, reread and use clues or a dictionary', ['Predicting: guess the ending of the whole text', 'Summarising: write the main points of the text', 'Evaluating: decide whether she likes the writer and the topic'], 'Clarifying means dealing with the confusing part before moving on.'),
    k(3, 'Which is NOT a good way to paraphrase?', 'Change one word and leave the rest the same', ['Say the main idea in a sentence of your own', 'Use different words that keep the same meaning', 'Explain the idea as you would to a friend'], 'A paraphrase must really be in your own words, not a copy with one word changed.'),
    k(3, 'A reader looks at the source of a newspaper article and sees it is from a magazine for farmers. What does this help her to do?', 'Predict the kind of facts and the point of view in the text', ['Check how many words and pages the whole article has altogether', 'Decide how many paragraphs to read', 'Avoid having to read the headings'], 'The source tells you the audience and purpose, which shapes what the text will say.'),
    k(3, 'What is the difference between summarising and paraphrasing?', 'A summary gives only the main points; a paraphrase restates all the meaning', ['A summary copies the text; a paraphrase changes the title', 'A summary is always done before reading; a paraphrase is always done after reading', 'There is no difference between the two words at all'], 'Summarising shortens; paraphrasing rewords without losing meaning.'),
    k(4, 'Before reading a text called "How Bees Make Honey", Sipho recalls a bee visiting the flowers at school. Which strategy is he using?', 'Activating prior knowledge', ['Summarising the main idea', 'Evaluating the writer\'s fairness', 'Annotating the margin'], 'He is connecting what he already knows to the new topic.'),
    k(4, 'A reader is told: "Evaluate the text." Which question should she ask?', 'Was the writer fair, and do I believe it?', ['How many sentences are in each paragraph?', 'What would be a good title for the text?', 'Which words rhyme with the last word?'], 'To evaluate is to judge quality, fairness, accuracy and your own opinion.'),
    k(4, 'Which pair of strategies work together to repair understanding when a passage is hard?', 'Slowing down and visualising', ['Skipping and guessing', 'Memorising and copying', 'Predicting and then stopping early'], 'Slowing down and making a mental picture help you follow what the words mean.'),
    k(4, 'A text says: "The Karoo is arid." Which paraphrase keeps the meaning?', 'The Karoo is very dry.', ['The Karoo is very large.', 'The Karoo is covered in snow.', 'The Karoo is very hot at night.'], 'Arid means dry, with little rain. The other statements add different ideas.'),
    k(4, 'A learner predicted that a story called "The Lost Key" would be about a dog. The story is about a boy and a locked gate. What should a good reader do?', 'Accept the prediction was wrong and revise it as new clues appear', ['Ignore the text and keep believing the dog idea', 'Stop reading because the prediction failed', 'Read the last line first and decide never to predict anything again'], 'Predictions are guesses that we adjust as we read.'),
    k(5, 'Which sentence is a TRUE paraphrase of: "Despite the downpour, the match went ahead"?', 'The game was played even though it was raining heavily.', ['The game was cancelled because of the very heavy rain that day.', 'The game went ahead because the rain had stopped.', 'The downpour came after the game had ended.'], 'Despite means "even though": the rain did not stop the game.'),
    k(5, 'A reader writes next to a passage: "Why didn\'t she tell her mother?" Which strategy is this?', 'Asking questions and annotating', ['Paraphrasing the entire text aloud', 'Predicting from the title', 'Skimming for dates'], 'Writing a question in the margin is both annotating and asking questions as you read.'),
    k(5, 'Neo says "I summarised the story by copying the first two sentences of every paragraph." Why is this weak?', 'Those sentences may not be the main points, and copying is not summarising', ['Summaries must always be longer than the text', 'Only the last paragraph of a text can ever be used when you make a summary of it', 'Summaries may not contain any facts at all'], 'A good summary picks out the main ideas and expresses them briefly in your own words.'),
  ],
};

// ───────────────────────── 2: context clues ─────────────────────────

const U2: Unit = {
  id: 'english-context-clues',
  title: B('Nuwe woorde raai en uitwerk', 'Working out new words'),
  blurb: B('Gebruik leidrade rondom ŉ woord, woorddele en die woordeboek.', 'Meet a strange word? Use clues around it, its parts, and the dictionary to crack it.'),
  pic: 'detective',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 1, 'Word-attack skills and context clues to work out meaning'),
    cap('R', 5, 0, 'Vocabulary development: inferring word meaning from context'),
    cap('L', 6, 0, 'Vocabulary: using context and word parts to find meaning'),
  ],
  pages: [
    pg(
      'Clues around the word',
      `You will meet new words every day. Before you reach for a dictionary, look at the sentence: it often gives clues. This is called using the context (the words around a word).\n\nExample: "The wind was so ferocious that it tore the washing off the line." The tearing of washing tells you ferocious means very strong or fierce.\n\nAsk: What is happening? Is the word positive or negative? What word class is it (noun, verb or adjective)? Which words nearby could help?`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      'Four kinds of context clue',
      `1. Definition clue: the meaning is given. "A nocturnal animal, one that is active at night, may sleep in a burrow by day."\n2. Example clue: examples show the meaning. "Reptiles such as lizards, snakes and crocodiles have scaly skin." The examples show what reptiles are.\n3. Synonym clue: a word with a similar meaning is nearby. "The path was narrow, only a slender strip between the rocks."\n4. Antonym (contrast) clue: an opposite shows the meaning. "Unlike his talkative sister, Sizwe was reserved." Reserved is the opposite of talkative, so it means quiet.\n\nWords like "unlike", "but", "however" and "while" often signal a contrast.`,
      {
        diagram: dg(
          `<rect x="20" y="20" width="170" height="120" rx="12" fill="#ffe3a3" ${S}/><rect x="210" y="20" width="170" height="120" rx="12" fill="#cfe8f7" ${S}/><rect x="20" y="160" width="170" height="120" rx="12" fill="#d5ecc2" ${S}/><rect x="210" y="160" width="170" height="120" rx="12" fill="#f6c6d4" ${S}/><path d="M105 60 h60 M105 80 h50 M295 60 h60 M295 80 h50 M105 200 h60 M105 220 h50 M295 200 h60 M295 220 h50" fill="none" ${S}/>`,
          [
            ['def', 105, 40, 'Definition clue', 'The writer explains the word, often between commas or dashes, or after "that is" and "which means".'],
            ['ex', 295, 40, 'Example clue', 'Examples such as "like lizards and snakes" show what a word means. Look for "such as", "like", "for example".'],
            ['syn', 105, 180, 'Synonym clue', 'A word with almost the same meaning appears nearby, sometimes after "or".'],
            ['ant', 295, 180, 'Contrast clue', 'An opposite is mentioned, with signals such as "but", "unlike", "however". The new word means the opposite.'],
          ],
        ),
      },
    ),
    pg(
      'Look inside the word',
      `If the sentence does not help, look inside the word. Many words are built from a prefix (start), a root (main part) and a suffix (end).\n\n"Unbelievable": un- (not) + believe + -able (can be). So it means "not able to be believed".\n"Disappear": dis- (opposite) + appear.\n"Transport": trans- (across) + port (carry).\n"Thoughtful": thought + -ful (full of).\n\nNotice also other words from the same family: if you know "beauty", then "beautician" and "beautify" become easier.\n\nThen check your idea: put your meaning into the sentence in place of the word. Does it still make sense? If not, try again or use a dictionary.`,
      { pic: 'puzzle-piece' },
    ),
    pg(
      'A passage to practise on',
      `In the dry Karoo, the farmer Mr Pieterse was frugal. He never bought anything he did not need, and he mended his boots again and again rather than buying new ones. His neighbour, in contrast, was extravagant and spent money on every shiny new gadget.\n\nAfter the first rains, the plain was suddenly lush. Grass, flowers and little bushes sprouted everywhere, thick and green. The farmer was elated. He ran out of his house, smiling and singing, and the sheep seemed to share his joy.\n\nFind the clues for frugal, extravagant, lush and elated.`,
      { pic: 'ewe' },
    ),
  ],
  asks: [
    k(1, 'What is the "context" of a word?', 'The words and sentences around it', ['The way it is spelled in a dictionary', 'The number of syllables it has', 'The sound it makes when you say it'], 'Context means the surrounding words that give clues to meaning.'),
    k(1, '"A nocturnal animal, one that is active at night, may sleep by day." What does nocturnal mean?', 'active at night', ['sleeping all year', 'living in water', 'afraid of people'], 'The clause "one that is active at night" defines the word.'),
    k(1, 'Which of these is a prefix?', 'un-', ['-ful', '-ness', 'believe'], 'A prefix comes at the start of a word. -ful and -ness are suffixes.'),
    k(1, '"Dis-" at the start of "disappear" means...', 'opposite or not', ['again and again', 'before', 'many'], 'Dis- usually reverses the meaning of the root word.'),
    k(2, '"Reptiles such as lizards, snakes and crocodiles have scaly skin." Which kind of clue helps you understand reptiles?', 'An example clue', ['A definition clue', 'A contrast clue', 'A rhyme clue'], 'The examples after "such as" show what reptiles are.'),
    k(2, '"The path was narrow, only a slender strip between the rocks." What does slender mean?', 'thin', ['wide', 'rocky', 'long'], 'The synonym "narrow" is the clue.'),
    k(2, 'Which signal word often points to an opposite (contrast) clue?', 'unlike', ['for example', 'such as', 'that is'], 'Words such as unlike, but and however introduce a contrast.'),
    k(2, 'What does "unbelievable" mean, from its parts: un- + believe + -able?', 'not able to be believed', ['able to be believed again', 'full of belief', 'a person who believes'], 'un- means not and -able means can be.'),
    k(2, 'What should you do AFTER guessing a word\'s meaning from context?', 'Put your meaning into the sentence to see if it makes sense', ['Forget the word and keep reading', 'Look for the same word in another book and copy down its meaning', 'Ask a friend to read the page aloud'], 'Testing your guess in the sentence checks that it fits.'),
    k(2, '"Thoughtful" is made of thought + -ful. What does it mean?', 'full of thought, considerate', ['completely without any thought', 'thinking again', 'thought before'], 'The suffix -ful means full of.'),
    k(3, '"Unlike his talkative sister, Sizwe was reserved." What does reserved mean?', 'quiet and not wanting to speak much', ['loud and always telling very funny jokes', 'angry about everything', 'very tidy and well organised'], 'Unlike signals an opposite, and reserved is the opposite of talkative.'),
    k(3, 'Mr Pieterse is described as frugal, and his neighbour as "in contrast, extravagant". What does frugal mean?', 'careful not to waste money', ['rich and always very generous', 'lazy and slow', 'cruel and unkind'], 'He mends boots rather than buying new ones, and his neighbour is the opposite.'),
    k(3, '"After the first rains the plain was lush: grass, flowers and bushes sprouted everywhere, thick and green." What does lush mean?', 'full of thick, healthy plant growth', ['dry and brown', 'dry, brown and almost bare of plants', 'cold and windy'], 'The description after the colon explains lush.'),
    k(3, '"He ran out smiling and singing." What does elated mean in "The farmer was elated"?', 'extremely happy', ['very tired', 'a little confused', 'rather cross'], 'Smiling and singing show joyful feelings.'),
    k(3, 'The word "transport" has the root "port", which means carry. What does the prefix trans- most likely mean?', 'across', ['under', 'again', 'before'], 'To transport is to carry across from one place to another.'),
    k(3, '"The cheetah was swift, so fast that the antelope had no chance." What does swift mean?', 'fast', ['sleepy', 'hungry', 'colourful'], 'The phrase "so fast" is a synonym clue.'),
    k(4, '"The bakery was always bustling, with customers coming and going and bakers calling out orders." Which word best replaces bustling?', 'busy and full of activity', ['quiet and empty', 'dirty and untidy all over the floor', 'new and shiny'], 'Customers coming and going and bakers calling out show lots of activity.'),
    k(4, '"Mpho\'s answer was ambiguous; it could be understood in two different ways." The clue after the semicolon is a...', 'definition clue', ['opposite-word clue', 'rhyme clue', 'example clue'], 'It explains the meaning directly.'),
    k(4, 'Which is the best way to deal with a word that context cannot help with?', 'Check the word parts, then use a dictionary', ['Leave out the whole paragraph', 'Pick the longest word in the sentence', 'Choose the first meaning that comes to mind'], 'Combine strategies: context, word parts, then dictionary.'),
    k(4, '"The pilot was apprehensive before the flight, but her co-pilot was calm and confident." What does apprehensive mean?', 'anxious', ['bored', 'cheerful', 'proud'], 'But signals a contrast with calm and confident, so apprehensive means worried.'),
    k(4, 'Which pair of words shares the prefix "dis-" meaning not or opposite?', 'disagree, disconnect', ['distance, district, display', 'dish, display', 'dive, dig'], 'Disagree means not agree; disconnect means undo a connection. The others only begin with the letters dis.'),
    k(4, '"The tourists marvelled at the vast Kalahari, an enormous stretch of sand that seemed to go on forever." What does vast mean?', 'very large', ['very hot', 'very old', 'very noisy'], 'Enormous and "go on forever" give the meaning.'),
    k(5, '"The chameleon was inconspicuous against the leaves, and the bird flew past without seeing it." What does inconspicuous most likely mean?', 'hard to notice', ['easy to find', 'afraid of birds', 'very slow'], 'The bird did not see it, so it blended in. Prefix in- also means not.'),
    k(5, 'Naledi guesses that "meticulous" means "careless" in: "The meticulous baker weighed every ingredient to the gram." Why is her guess wrong?', 'Weighing everything exactly suggests very careful, not careless', ['The sentence is far too short to be sure about the meaning of anything', 'Baker is a noun and meticulous must be a noun too', 'Gram is a measurement so it has no clue at all'], 'Context shows exactness, so meticulous means very careful. Always test the guess in the sentence.'),
    k(5, '"Although the lion looked docile, the guide warned us never to leave the vehicle." What can we work out about docile?', 'It means gentle or calm, which is the opposite of dangerous', ['It means very hungry, as the lion wants to eat us', 'It means sleeping, since the lion is lying down', 'It means invisible, as the lion hides in the long grass nearby'], 'Although introduces a contrast with the warning, so docile means gentle.'),
  ],
};

// ───────────────────────── 3: text structures ─────────────────────────

const U3: Unit = {
  id: 'english-text-structures',
  title: B('Teksstrukture', 'Text structures: how writers organise ideas'),
  blurb: B('Volgorde, beskrywing, vergelyking, oorsaak en gevolg, probleem en oplossing.', 'Sequence, description, comparison, cause and effect, problem and solution: spot the pattern.'),
  pic: 'bar-chart',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 0, 'Text structures: lists, sequential order, description, main point and supporting points'),
    cap('R', 5, 0, 'Text structures: cause and effect identified'),
    cap('R', 6, 0, 'Text structures: compare and contrast, problem and solution, cause and effect'),
  ],
  pages: [
    pg(
      'Every text has a shape',
      `Writers organise their ideas in patterns, called text structures. If you can spot the pattern, you can find information faster and understand how the ideas link.\n\nFive common patterns:\n1. Sequence (order of events or steps)\n2. Description (a topic and its features)\n3. Compare and contrast (how things are alike and different)\n4. Cause and effect (why something happened, and what followed)\n5. Problem and solution (a difficulty and how it was solved)\n\nSignal words help: first, next, then (sequence); for example, also, features (description); similarly, however (compare); because, so, as a result (cause and effect); the problem was, solved by (problem and solution).`,
      {
        diagram: dg(
          `<rect x="15" y="15" width="115" height="80" rx="10" fill="#ffe3a3" ${S}/><path d="M30 45 h20 M60 45 h20 M90 45 h20" fill="none" ${S}/><path d="M50 45 l-5 -5 m5 5 l-5 5 M80 45 l-5 -5 m5 5 l-5 5" fill="none" ${S}/>
<circle cx="200" cy="55" r="40" fill="#cfe8f7" ${S}/><circle cx="200" cy="55" r="12" fill="#fff" ${S}/><path d="M200 43 v-18 M212 55 h18 M200 67 v18 M188 55 h-18" fill="none" ${S}/>
<circle cx="300" cy="55" r="32" fill="#d5ecc2" ${S}/><circle cx="345" cy="55" r="32" fill="#f6c6d4" fill-opacity="0.85" ${S}/>
<rect x="15" y="140" width="100" height="60" rx="10" fill="#e3d6f7" ${S}/><rect x="165" y="140" width="100" height="60" rx="10" fill="#ffc48a" ${S}/><path d="M115 170 h50 l-10 -8 m10 8 l-10 8" fill="none" ${S}/>
<rect x="15" y="225" width="100" height="60" rx="10" fill="#f6b8c6" ${S}/><rect x="165" y="225" width="100" height="60" rx="10" fill="#fff0a8" ${S}/><path d="M115 255 h50 l-10 -8 m10 8 l-10 8" fill="none" ${S}/>`,
          [
            ['seq', 72, 30, 'Sequence', 'Events or steps in order. Signal words: first, next, then, finally.'],
            ['desc', 200, 55, 'Description', 'A topic in the middle and its details around it. Signal words: for example, also, it has.'],
            ['comp', 322, 55, 'Compare and contrast', 'Two things in overlapping circles: the overlap shows what they share. Signal words: both, however, but.'],
            ['ce', 140, 170, 'Cause and effect', 'The cause leads by an arrow to the effect. Signal words: because, as a result, so.'],
            ['ps', 140, 255, 'Problem and solution', 'A difficulty and the way it was solved. Signal words: the problem, one solution, solved.'],
          ],
        ),
      },
    ),
    pg(
      'Sequence and description',
      `Sequence: "To make a paper boat, first fold the sheet in half. Next, fold the top corners to the middle. Then turn up the bottom strips. Finally, pull the sides apart." The order matters.\n\nDescription: "The Cape sugarbird is a bird of the fynbos. It has a very long tail, a curved beak and a bright yellow patch under the tail. It feeds on the nectar of proteas." This tells you the topic and then its features, in no special order.\n\nTo find a main idea in a description, ask: what is the one thing that all the details are about?`,
      { pic: 'bird' },
    ),
    pg(
      'Compare, cause, solve',
      `Compare and contrast: "Both the leopard and the cheetah have spots. However, the cheetah is built for speed, whereas the leopard is stronger and climbs trees."\n\nCause and effect: "Because the dam was nearly empty, the town introduced water restrictions. As a result, people took shorter showers."\n\nProblem and solution: "Penguins at Boulders Beach were disturbed by tourists. Rangers built boardwalks so that visitors can watch without walking among the nests."\n\nNote: the cause is WHY something happened, and the effect is WHAT happened. "Because" introduces the cause.`,
      { pic: 'penguin' },
    ),
    pg(
      'Read and name the structure',
      `Text A: "Kgosi loves summer, but his cousin Mia prefers winter. In summer Kgosi swims and eats ice cream, whereas Mia loves hot chocolate and warm blankets."\n\nText B: "Many learners at the school were late because the road flooded after heavy rain. The principal arranged for a bus to collect children from the low-lying area."\n\nText C: "First the seeds are planted. After about a week, tiny shoots appear. Later, the plant grows leaves. At last it flowers."\n\nCan you name the structure of each? (A compares; B has cause and effect and also problem and solution; C is a sequence.)`,
      { pic: 'seedling' },
    ),
  ],
  asks: [
    k(1, 'A text that tells the steps for making tea in the correct order has which structure?', 'Sequence', ['Description', 'Comparison', 'Problem and solution'], 'Steps in order are a sequence.'),
    k(1, 'Which signal word often shows a cause?', 'because', ['however', 'finally', 'for example'], '"Because" gives the reason something happened.'),
    k(1, 'Which of these is a sequence signal word?', 'next', ['unlike', 'whereas', 'similarly'], '"Next" tells us the order of steps or events.'),
    k(1, 'A text describes a lion: its mane, size, habitat and diet. Which structure is it?', 'Description', ['Sequence', 'Cause and effect', 'Compare and contrast'], 'The text lists the features of one topic.'),
    k(2, 'In "Both the leopard and the cheetah have spots. However, the cheetah is built for speed", which word shows a contrast?', 'However', ['cheetah', 'have', 'built'], '"However" signals a difference.'),
    k(2, '"The dam was nearly empty, so the town introduced water restrictions." What is the effect?', 'The town introduced water restrictions.', ['The dam was nearly empty during the summer.', 'The town was small.', 'The weather was warm.'], 'The effect is what happened as a result.'),
    k(2, 'What does a Venn diagram (two overlapping circles) show?', 'How two things are alike and different', ['The order of events in a long adventure story', 'The steps for making something', 'The parts of a flower'], 'The overlapping part shows what the two things share.'),
    k(2, 'What do we call a text that explains a difficulty and how it was solved?', 'Problem and solution', ['Description of a place', 'Sequence', 'Persuasion'], 'The pattern is problem first, then the solution.'),
    k(2, 'Which signal words suggest compare and contrast?', 'both, whereas, similarly', ['first, then, finally', 'because, so, therefore', 'for example, such as, includes'], 'These words show likeness or difference.'),
    k(2, '"First the seeds are planted. After a week, tiny shoots appear. Later, leaves grow." What is the structure?', 'Sequence', ['Cause and effect', 'Description', 'Compare and contrast'], 'The text moves through time using words such as first, after, later.'),
    k(3, '"Many learners were late because the road flooded." What is the CAUSE?', 'The road flooded.', ['Many learners were late.', 'The school opened.', 'The rain stopped.'], 'The word because introduces the cause.'),
    k(3, '"Kgosi loves summer, but Mia prefers winter." Which structure is this?', 'Compare and contrast', ['Sequence', 'Problem and solution', 'Description'], 'It shows how two people are different.'),
    k(3, 'A text begins: "The main problem facing the village was a lack of clean water." What would you expect next?', 'How the problem was solved or what could be done', ['A step-by-step recipe for making fresh brown bread', 'A list of colours and shapes', 'A poem about the sea'], 'A problem is usually followed by one or more solutions.'),
    k(3, 'A writer wants to explain why the Karoo is so dry. Which structure fits best?', 'Cause and effect', ['Sequence of a recipe', 'Description of a person', 'Comparison of two games'], 'Explaining why something happens is cause and effect.'),
    k(3, '"Penguins at Boulders Beach were disturbed by tourists. Rangers built boardwalks." What is the solution?', 'Rangers built boardwalks.', ['Penguins were disturbed.', 'Tourists visit the beach.', 'Boulders Beach is in Cape Town.'], 'The boardwalks solve the problem of tourists disturbing the penguins.'),
    k(3, 'Which sentence shows a cause and effect relationship?', 'She forgot her umbrella, so she got wet.', ['She has a red umbrella and a blue coat.', 'First she wore a coat, then she took a bag.', 'Both umbrellas and coats keep you dry.'], '"So" links the cause (forgot umbrella) with the effect (got wet).'),
    k(4, 'Which of these is the effect in: "As a result of the strike, the buses stopped running"?', 'The buses stopped running.', ['There was a strike.', 'A result was reported to the council.', 'The town was big.'], 'The effect follows "as a result of" the cause (the strike).'),
    k(4, 'A paragraph begins: "Lions and tigers are alike in many ways, but different in others." What is its structure?', 'Compare and contrast', ['Sequence', 'Cause and effect', 'Description of a single animal'], 'The opening sentence promises likenesses and differences.'),
    k(4, 'In which text would you expect the words "first", "then" and "finally"?', 'Instructions for planting a bean', ['A description of a beach', 'A poem about a lion', 'A comparison of two large coastal cities'], 'These signal words show the order of steps.'),
    k(4, 'Which text could be organised as BOTH cause and effect AND problem and solution?', 'A report on how a town ended load-shedding in its clinic with solar panels', ['A list of the colours of the rainbow', 'A recipe for pumpkin soup', 'A description of a quiet street at night after all the shops have closed for the day'], 'A problem (no power) has causes and effects, and a solution (solar panels).'),
    k(4, 'A heading in a book says "Frogs and toads: how they differ". What structure will the text use?', 'Compare and contrast', ['Sequence', 'Problem and solution', 'Chronological story'], 'The heading says how two things differ.'),
    k(4, 'Which is the best main idea for a description with these details: gives milk, chews grass, has four stomachs, lives on farms?', 'The cow is a useful farm animal with special features.', ['Cows are faster than horses.', 'First the farmer wakes up early, then he milks the cows.', 'Farms are bigger than houses.'], 'The main idea is the one topic that all the details support.'),
    k(5, '"Despite high prices, many families still buy bread daily, whereas some choose to bake their own." Which TWO structures does the sentence use?', 'Contrast and a touch of cause and effect', ['Pure sequence of steps', 'Description with no contrast at all in it', 'Problem and solution only'], '"Despite" and "whereas" show contrast; high prices lead to a choice: a mild cause-and-effect pattern.'),
    k(5, 'Read: "The river flooded. The fields were underwater. Farmers lost their crops. The government sent food." Which structure BEST fits?', 'Cause and effect chain', ['Description of one farm', 'Comparison of rivers', 'Instructions for farmers'], 'Each event leads to the next: a chain of causes and effects.'),
    k(5, 'A learner says "Because" always introduces the effect. What is wrong with this?', '"Because" introduces the cause; the effect is the other part', ['"Because" is always used to introduce a sequence of events in time', '"Because" never appears in sentences', '"Because" introduces both at once'], 'In "We stayed in because it rained", the reason (cause) follows because.'),
  ],
};

// ───────────────────────── 4: folklore genres ─────────────────────────

const U4: Unit = {
  id: 'english-folklore-genres',
  title: B('Volksverhale', 'Folklore: fables, myths, legends and folktales'),
  blurb: B('Slim diere, groot helde en verhale oor hoe die wêreld ontstaan het.', 'Clever animals, heroes and stories of how the world began: kinds of traditional tales.'),
  pic: 'fox',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Folklore: myths, legends and folktales (plot, characters, setting, message)'),
    cap('R', 4, 2, 'Fables, myths and legends'),
    cap('R', 5, 3, 'Folklore: characters, message and realistic versus unrealistic events'),
    cap('R', 6, 1, 'Folklore'),
  ],
  pages: [
    pg(
      'Stories that travel from mouth to mouth',
      `Folklore is the collection of stories, sayings and songs that a community passes on by telling them, long before they were ever written down. The tellers are often unknown. Each time a story is told, it may change a little.\n\nFolklore has several kinds of tale:\n- A folktale is a traditional story about ordinary or imaginary people and animals.\n- A fable is a short tale, often with talking animals, that teaches a lesson called the moral.\n- A myth explains something in nature or in the world, such as why we have thunder or how the first people lived.\n- A legend is about a hero or place, with some real history mixed with exaggeration.`,
      { pic: 'scroll' },
    ),
    pg(
      'A fable',
      `The Tortoise and the Thirsty Birds\n\nIn a dry year, a flock of birds flew over the veld looking for water. "There is a pool near the baobab," said an old tortoise, "but only if you work together." The proud hornbill laughed. "I need no help." He dipped his long beak into the narrow pot of the pool, but the water was too low to reach.\n\nOne by one the other birds dropped small stones into the pot until the water rose to the brim. Then everyone drank, even the hornbill, who was ashamed.\n\nMoral: Working together gets more done than pride.`,
      { pic: 'turtle' },
    ),
    pg(
      'A "why" myth and a legend',
      `Myth: Why the Hare has a Split Lip\n\nLong ago, the Moon sent the Hare with a message for people: "Just as I die and live again, so will you." But the Hare forgot the message and told people, "You will die and never live again." The angry Moon struck the Hare, and the mark is still on its lip. The myth explains why hares look as they do, and why people die.\n\nLegend: a hero called Lerato is said to have led her village to safety through the mountains in a great storm. People still tell where she crossed the river, and show a flat rock as proof. The mountains and river are real places, but the story has grown larger over time.`,
      { pic: 'rabbit' },
    ),
    pg(
      'What to look for',
      `When you read folklore, ask:\n\nCharacters: are they animals acting like people? Is there a trickster, who wins by cleverness (the hare, the jackal, Anansi the spider)?\nSetting: where and when? (Often "long ago" and a simple place such as a veld, a river or a village.)\nPlot: a clear beginning, a problem, a solution.\nRealistic or unrealistic? Talking animals and magic are unrealistic; a hero crossing a real mountain may be realistic.\nMessage: what does the story teach? The moral may be stated at the end or you may have to work it out.\n\nThe patterns often come in threes (three tries, three brothers) and the endings are clear and simple.`,
      { pic: 'fox' },
    ),
  ],
  asks: [
    k(1, 'What is a fable?', 'A short story, often with talking animals, that teaches a lesson', ['A long book about real events in the history of South Africa and its people', 'A poem with four lines that rhyme', 'A newspaper report on an animal'], 'A fable teaches a lesson, called the moral.'),
    k(1, 'What is the lesson of a fable called?', 'The moral', ['The plot', 'The setting', 'The chorus'], 'The moral is the message the story teaches.'),
    k(1, 'Which kind of story explains why something in nature is the way it is?', 'A myth', ['A recipe', 'A news report', 'A diary entry'], 'Myths often explain natural things such as thunder or why animals look as they do.'),
    k(1, 'Which of these is unrealistic?', 'A tortoise speaking to a flock of birds', ['A girl walking to school', 'A farmer ploughing his field', 'A dam running low during a long summer drought'], 'Animals cannot really talk, so this is an unrealistic event.'),
    k(2, 'What is a trickster in folklore?', 'A clever character who wins by cunning', ['A very strong king or queen', 'A teacher who sets very hard tests every single week', 'A farmer who loses his sheep'], 'The hare, the jackal and Anansi are tricksters.'),
    k(2, 'In "The Tortoise and the Thirsty Birds", what is the moral?', 'Working together gets more done than pride.', ['Tortoises are wiser than birds.', 'Water is found only near very old baobab trees.', 'It is best to travel alone.'], 'The hornbill\'s pride failed, but cooperation got everyone a drink.'),
    k(2, 'Why did the hornbill not manage to drink on his own?', 'The water in the pot was too low for his beak', ['He was too tired to fly', 'The tortoise told him to wait until the evening came', 'He could not find the pool'], 'The pool was narrow and low until the birds raised the water with stones.'),
    k(2, 'What is a legend?', 'A story about a hero or place that mixes real history with exaggeration', ['A story told only about animals that talk and give advice to one another', 'A set of instructions to follow', 'A very short poem with a refrain'], 'Legends may be partly true, but grow larger over time.'),
    k(2, 'In the myth, what happened when the Hare forgot the Moon\'s message?', 'It told people the wrong message and was struck by the Moon', ['The Moon forgave it and sent a new message', 'The people ignored the Hare entirely', 'The Hare became the new king of all the animals on the open veld'], 'This myth explains why hares have a split lip.'),
    k(2, 'Where do most folktales come from?', 'They were told aloud over many years before being written down', ['They were invented by modern authors', 'They were first written down by teachers for use in school exams', 'They were copied from newspapers'], 'Folklore passes from person to person by telling.'),
    k(3, 'Why do you think many folktales say "long ago"?', 'It shows that the story belongs to the distant past and is not a real report', ['It proves that the story is completely true', 'It tells us the exact date it happened', 'It means that the story is meant only for very young children at bedtime every night'], 'The phrase sets the story outside real time.'),
    k(3, 'The story of Lerato crossing the river is a legend because...', 'it is linked to real places but the hero\'s story has grown with telling', ['it is about talking animals that each teach a different moral to the reader', 'it explains how the Moon began to shine', 'it describes how to cross a river safely'], 'Legends are tied to real people or places but are partly exaggerated.'),
    k(3, 'A story has a hare who tricks a hungry lion into jumping into a well. Why would a storyteller choose a small animal to win?', 'To show that cleverness can beat strength', ['To prove that small animals are never afraid', 'To teach children how to dig a well', 'To explain why lions have manes'], 'The small trickster winning is a common folktale message.'),
    k(3, 'Which detail in a fable shows the story is NOT realistic?', 'The animals talk and give advice to one another', ['The story has a clear beginning, a middle and an end', 'The story takes place near a river', 'The story has a problem to solve'], 'Talking animals are impossible in real life.'),
    k(3, 'Which character in "The Tortoise and the Thirsty Birds" gives the advice that solves the problem?', 'The old tortoise', ['The proud hornbill', 'A flock of small birds', 'The baobab tree'], 'The tortoise tells the birds about the pool and how to work together.'),
    k(3, 'Which of these is the setting of "The Tortoise and the Thirsty Birds"?', 'The dry veld near a baobab tree', ['A busy city street in the middle of the night', 'A ship in a stormy sea', 'The classroom of a school'], 'The setting is where and when a story takes place.'),
    k(4, 'A tale ends: "And that is why the leopard has spots." Which kind of tale is it most likely?', 'A myth or "why" story', ['A news report', 'A weather forecast', 'A set of instructions'], 'It explains a feature of nature.'),
    k(4, 'Which statement is the MORAL of a story about a boy who cried "Wolf" and was not believed when a real wolf came?', 'People who tell lies are not believed when they tell the truth.', ['Wolves only attack at night.', 'Shepherds should always avoid steep hills and open fields at night.', 'Boys are always bored.'], 'A moral is the general lesson of the story.'),
    k(4, 'Why might a storyteller make the same thing happen three times in a folktale (three tries, three brothers)?', 'The pattern builds tension and makes the story easy to remember', ['Because a story must always have exactly three characters and three places', 'To make the story as long as possible', 'To show that the writer ran out of new ideas'], 'Repetition in threes helps tellers and listeners recall and enjoy the tale.'),
    k(4, 'Which is the best description of the difference between a fable and a myth?', 'A fable teaches a moral; a myth explains why something in nature is so', ['A fable is true; a myth is always false', 'A fable is always a very long book; a myth is always only a single sentence', 'A fable has no animals; a myth always has'], 'Both are unrealistic, but they have different purposes.'),
    k(4, 'A story says the Moon "struck the Hare". What literary device is used?', 'Personification', ['Onomatopoeia', 'Rhyme and rhythm', 'Simile'], 'The Moon is given a human action.'),
    k(5, 'A folktale tells of a mountain that "grew angry and spat fire." What natural event might the story be explaining?', 'A volcano erupting', ['A river flooding its banks', 'A sandstorm', 'A solar eclipse'], 'Myths often explain natural events in story form.'),
    k(5, 'Why are folktales still valuable today even though they are not factually true?', 'They pass on a community\'s values, humour and ideas on how to live', ['They give the exact dates of all the great historical wars of Africa', 'They replace the need for science', 'They are the only way to learn to read'], 'Folklore carries cultural values and wisdom.'),
    k(5, 'The hornbill laughs at the tortoise at first, but later feels ashamed. What does this change in his character show?', 'He learns that his pride was wrong', ['He becomes the strongest bird', 'He wants to leave the veld', 'He decides to play a trick on the tortoise'], 'The shame at the end tells us he has learnt the moral.'),
  ],
};

// ───────────────────────── 5: narrative techniques ─────────────────────────

const MOUNTAIN = `
<path d="M20 240 L200 50 L380 240" fill="#d5ecc2" ${S}/>
<path d="M20 240 H380" fill="none" ${S}/>
<path d="M20 240 L70 225 L130 160 L200 50 L270 140 L330 215 L380 240" fill="none" stroke="#c0392b" stroke-width="4"/>
<circle cx="200" cy="50" r="6" fill="#c0392b"/>
`;

const U5: Unit = {
  id: 'english-narrative-techniques',
  title: B('Verteltegnieke', 'Plot, conflict and point of view'),
  blurb: B('Konflik, hoogtepunt, wie vertel die storie, en slim leidrade vooruit.', 'Conflict, climax, who tells the story, and clever clues ahead: how authors build a story.'),
  pic: 'mountain',
  ages: ['9-11'],
  caps: [
    cap('R', 4, 0, 'Story features: plot, characters, setting, theme and message'),
    cap('R', 5, 0, 'Narrative voice and point of view'),
    cap('R', 6, 3, 'Suspense, twist and central idea in a novel'),
  ],
  pages: [
    pg(
      'The shape of a plot',
      `A plot is more than a list of events. It is a chain in which each event leads to the next. Most plots follow a shape like a mountain.\n\n1. Exposition (beginning): we meet the characters and the setting.\n2. Rising action: a problem begins and things get harder.\n3. Climax: the most exciting point, where the main character faces the problem.\n4. Falling action: the effects of the climax unfold.\n5. Resolution (ending): the problem is solved and loose ends are tied up.\n\nTap the mountain to see where each part sits.`,
      {
        pic: 'mountain',
        diagram: dg(MOUNTAIN, [
          ['expo', 55, 222, 'Exposition', 'The start: characters, place and time are introduced. Life is normal.'],
          ['rise', 135, 150, 'Rising action', 'A problem appears and builds. Each event adds tension.'],
          ['climax', 200, 50, 'Climax', 'The turning point: the most exciting moment, when the main problem is faced.'],
          ['fall', 275, 130, 'Falling action', 'What happens right after the climax as the problem is dealt with.'],
          ['res', 345, 222, 'Resolution', 'The ending: the problem is solved and we see how things have changed.'],
        ]),
      },
    ),
    pg(
      'Conflict: what makes a story go',
      `A story needs conflict: a struggle that the main character has to face. Without a problem, there is no story.\n\nKinds of conflict:\n- Character versus character: two people want opposite things.\n- Character versus nature: a flood, a drought, a wild animal.\n- Character versus self: a character struggles with fear, jealousy or a hard decision (a dilemma).\n- Character versus society: a character feels that a rule or custom is unfair.\n\nA story may have more than one conflict. The main conflict is resolved at the end, so that the reader feels satisfied.`,
      { pic: 'crossed-swords', fun: 'Many famous stories have a "character versus nature" conflict, like a sailor against a storm or a climber against a mountain.' },
    ),
    pg(
      'Who is telling the story?',
      `The narrator is the voice that tells the story. The point of view is the position from which it is told.\n\nFirst person: the narrator is a character and says "I". "I held my breath as the footsteps came closer." We see only what that person sees and feels.\n\nThird person: the narrator is outside the story and says "he", "she" and "they". "She held her breath as the footsteps came closer." The narrator may know what one character thinks (limited) or what everyone thinks (omniscient).\n\nChanging the point of view changes how close we feel to the character, and what we are allowed to know.`,
      { pic: 'speaking-head' },
    ),
    pg(
      'Clues and jumps in time',
      `Foreshadowing is a hint of something that will happen later. In a story, an old man warns, "Never cross the river at dusk." We feel something may go wrong at the river. This builds suspense, the excited worry about what will happen next.\n\nA flashback is a jump back in time to show something that happened earlier: "Mandla stared at the empty chair. Three years ago, his grandfather had sat there every evening, telling stories."\n\nA twist is a surprising turn at the end that changes what we understood, such as discovering the "thief" was actually a hungry dog.\n\nThese techniques keep the reader curious and thinking.`,
      { pic: 'hourglass-not-done' },
    ),
  ],
  asks: [
    k(1, 'Where does the climax of a story come?', 'At the most exciting point of the plot', ['At the very first sentence', 'After the story is finished and the book is closed', 'In the title of the story'], 'The climax is the high point or turning point of the plot.'),
    k(1, 'What is conflict in a story?', 'A struggle or problem the main character faces', ['A very long description of a place, a time and the weather', 'A list of the characters\' names', 'The ending of the story'], 'Conflict drives the plot.'),
    k(1, '"I opened the door and stepped into the dark room." Which point of view is this?', 'First person', ['Second person', 'Third person', 'No point of view'], 'The narrator uses "I", so it is told in the first person.'),
    k(1, 'What do we call the very end of a story, where the problem is solved?', 'The resolution', ['The exposition', 'The rising action', 'The foreshadowing'], 'The resolution wraps up the plot.'),
    k(2, 'What happens in the exposition?', 'We meet the characters and the setting', ['The problem is finally solved', 'The most exciting moment of the whole story happens', 'The narrator explains the moral'], 'The exposition sets the scene.'),
    k(2, 'A boy is lost in a blizzard on a mountain. What kind of conflict is this?', 'Character versus nature', ['Character versus character', 'Character versus society', 'There is no conflict'], 'His struggle is with a natural force.'),
    k(2, '"She held her breath as the footsteps came closer." Which point of view is this?', 'Third person', ['First person', 'Second person', 'It has no narrator'], 'The narrator uses "she", so it is third person.'),
    k(2, 'What is a flashback?', 'A jump back in time to an earlier event', ['A hint about what will probably happen later', 'A surprising ending to a story', 'A list of the main characters'], 'A flashback shows an earlier event to give background.'),
    k(2, 'What is foreshadowing?', 'A hint of something that will happen later', ['A summary of the whole story', 'A description of the setting', 'A word that sounds like the noise it describes'], 'Foreshadowing gives clues about the future.'),
    k(2, 'Which part of the plot comes right after the climax?', 'Falling action', ['Exposition', 'The rising action', 'Title'], 'After the climax, the events wind down towards the resolution.'),
    k(3, 'Nandi cannot decide whether to tell the teacher that her best friend copied. What kind of conflict is this?', 'Character versus self', ['Character versus nature', 'Character versus society', 'Character versus machine'], 'She struggles with her own conscience: a dilemma.'),
    k(3, 'An old man warns: "Never cross the river at dusk." Later a child crosses at dusk and has a scare. What was the old man\'s warning?', 'Foreshadowing', ['A twist', 'A sudden flashback', 'A simile'], 'The warning hinted at the danger to come.'),
    k(3, 'Which sentence is a flashback?', 'Mandla stared at the empty chair; years ago his grandfather had sat there.', ['Mandla stared at the chair, which was empty.', 'Mandla knew his grandfather would soon come back and sit in the chair again.', 'Mandla wondered what he would eat for dinner.'], 'It jumps back three years to an earlier time.'),
    k(3, 'In which point of view can the reader know only what ONE character sees and feels?', 'First person, or limited third person', ['An omniscient narrator that knows everything', 'A newspaper report with quotes', 'A set of instructions'], 'First person and limited third person stay close to one character.'),
    k(3, 'A story ends when we find out the "burglar" was the family\'s hungry dog. What is this ending?', 'A twist', ['A flashback', 'The exposition', 'A moral'], 'A twist surprises us by changing what we thought.'),
    k(4, 'Why might an author choose first-person narration for a scary story?', 'The reader feels the fear closely through the narrator\'s eyes', ['It lets the narrator know what every single character thinks and feels', 'It makes the story shorter', 'It removes the need for any setting'], 'First person puts us right inside the narrator\'s experience.'),
    k(4, 'In the rising action, what generally happens?', 'The problem grows and tension builds', ['The ending is shown to the reader', 'The characters are introduced one by one', 'Everything is explained in a moral'], 'Events become more tense as we approach the climax.'),
    k(4, 'Which of these best shows suspense?', 'The footsteps stopped outside the door. The handle slowly began to turn.', ['The cat slept on the warm mat all afternoon.', 'The market sold fruit, bread and fresh vegetables.', 'Bongi enjoyed learning about the different kinds of rocks in the old museum.'], 'Suspense is the nervous waiting for what will happen next.'),
    k(4, 'A story begins at the end of the day and then goes back to the morning. Which technique is this?', 'Flashback', ['Foreshadowing', 'Personification', 'Moral'], 'Going back to an earlier time is a flashback.'),
    k(4, 'Which is an example of "character versus society"?', 'A girl who wants to go to school in a village where girls stay at home', ['A man who loses his way in a snowstorm high up in the mountains at night', 'Two brothers who argue about a bicycle', 'A boy who worries that he is not brave'], 'Her struggle is with the customs of her community.'),
    k(4, 'In "I never told anyone what I saw", which word shows the narrator holds back information, building curiosity?', 'never told', ['I', 'what', 'what I saw'], 'Hinting at a secret makes the reader want to know more.'),
    k(5, 'A story\'s climax is when Lindiwe finally dives into the river to save her brother. What is the best resolution?', 'Both children reach the bank safely and Lindiwe sees how brave she was', ['The story begins all over again with a brand new character and a new setting', 'A description of the weather on the farm', 'Lindiwe is introduced to her teacher'], 'The resolution solves the main problem and shows how the character has changed.'),
    k(5, 'An omniscient narrator differs from a first-person narrator because it...', 'can tell what many characters are thinking', ['is always one of the characters', 'never describes any setting', 'speaks only in the present tense and never uses names'], 'Omniscient means all-knowing.'),
    k(5, 'A writer opens a story with: "The day the baboons came began like any other." Why is this a good opening?', 'It hints that something unusual will happen, making us curious', ['It tells us the entire plot in one line', 'It introduces ten characters at once', 'It explains the moral of the story first before anything has happened'], 'A hint creates a hook that makes the reader want to continue.'),
  ],
};

export const UNITS_ENGLISH30: Unit[] = [U1, U2, U3, U4, U5];
