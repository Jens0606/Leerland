// Offline tasks: work from the school curriculum (CAPS) that an app cannot mark: speaking, reading aloud
// to a person, longer writing, experiments, presentations and physical activities. The child sees the
// task on the island of its subject and does it away from the screen; the parent then marks it against a
// RUBRIC of three to five criteria (Not yet 0, Almost 1, Yes 2 each) in the parents' area.
// The words for the child (title and instruction) are spoken by the recorded voice, so they are voice clips
// (see offlineTaskClips, used by src/voice/phrases.ts).
//
// To add a task: add a line to TASKS below. `age`: 'b' = both age bands, 'y' = 6–8 only, 'o' = 9–11 only.
import type { Both } from './knowledge-kit';
import type { MarkSubject } from '../marks/subjects';

export type TaskAge = '6-8' | '9-11';

export interface Criterion {
  id: string;
  text: Both;
}

export interface OfflineTask {
  id: string;
  subject: MarkSubject;
  ages: TaskAge[];
  /** an emoji picture (Noto name) */
  pic: string;
  title: Both;
  /** what the child reads and hears: short, friendly, and ending in what to show the parent */
  say: Both;
  /** three to five things for the parent to tick */
  rubric: Criterion[];
}

type C = [string, string];
const AGES = { b: ['6-8', '9-11'], y: ['6-8'], o: ['9-11'] } as const;

function task(subject: MarkSubject, n: number, age: keyof typeof AGES, pic: string, title: C, say: C, rubric: C[]): OfflineTask {
  return {
    id: `${subject}-${n}`,
    subject,
    ages: [...AGES[age]],
    pic,
    title: { af: title[0], en: title[1] },
    say: { af: say[0], en: say[1] },
    rubric: rubric.map(([af, en], i) => ({ id: `c${i + 1}`, text: { af, en } })),
  };
}

// criteria that many tasks share
const NEAT: C = ['Netjies en versigtig gedoen', 'Done neatly and carefully'];
const ALONE: C = ['Self gedoen, sonder baie hulp', 'Done on their own, without much help'];
const EXPLAIN: C = ['Kon duidelik verduidelik wat hulle gedoen het', 'Could explain clearly what they did'];
const CLEAR: C = ['Praat duidelik en hard genoeg', 'Speaks clearly and loud enough'];

export const TASKS: OfflineTask[] = [
  // ----- Afrikaans -----
  task('afrikaans', 1, 'b', 'pencil', ['Skryf oor jou naweek', 'Write about your weekend'], ['Skryf \'n paar sinne oor jou naweek. Wys dit vir jou ouer.', 'Write a few sentences about your weekend. Show it to your parent.'],
    [['Sinne begin met \'n hoofletter', 'Sentences start with a capital letter'], ['Sinne eindig met \'n punt', 'Sentences end with a full stop'], ['Dit maak sin en vertel wat gebeur het', 'It makes sense and tells what happened'], ['Netjiese handskrif', 'Neat handwriting']]),
  task('afrikaans', 2, 'b', 'open-book', ['Lees \'n gedig hardop', 'Read a poem aloud'], ['Kies \'n gedig of \'n storie en lees dit hardop vir jou ouer, met uitdrukking.', 'Choose a poem or a story and read it aloud to your parent, with expression.'],
    [['Lees duidelik en nie te vinnig nie', 'Reads clearly and not too fast'], ['Hou stil by punte en kommas', 'Pauses at full stops and commas'], ['Lees met uitdrukking', 'Reads with expression'], ['Kan vertel waaroor dit gaan', 'Can tell what it is about']]),
  task('afrikaans', 3, 'b', 'speaking-head', ['Vertel \'n storie', 'Tell a story'], ['Vertel vir jou ouer wat vandag gebeur het: wat eerste, wat daarna en hoe dit geëindig het.', 'Tell your parent what happened today: what came first, what came next and how it ended.'],
    [['Het \'n begin, \'n middel en \'n einde', 'Has a beginning, a middle and an end'], ['Gebruik hele sinne', 'Uses whole sentences'], CLEAR, ['Hou die luisteraar se aandag', 'Keeps the listener interested']]),
  task('afrikaans', 4, 'b', 'writing-hand', ['Diktee', 'Dictation'], ['Jou ouer lees tien woorde of sinne voor. Skryf dit neer en kyk saam na die spelling.', 'Your parent reads out ten words or sentences. Write them down and check the spelling together.'],
    [['Ten minste 6 uit 10 reg gespel', 'At least 6 out of 10 spelt correctly'], ['Hoofletters en punte reg', 'Capital letters and full stops right'], ['Leesbare handskrif', 'Readable handwriting']]),
  task('afrikaans', 5, 'y', 'artist-palette', ['Teken en skryf', 'Draw and write'], ['Teken jou gunsteling-dier en skryf drie sinne daaroor.', 'Draw your favourite animal and write three sentences about it.'],
    [['Die prentjie pas by die sinne', 'The picture matches the sentences'], ['Drie sinne geskryf', 'Three sentences written'], ['Sinne begin met \'n hoofletter en eindig met \'n punt', 'Sentences start with a capital and end with a full stop']]),
  task('afrikaans', 6, 'o', 'envelope', ['Skryf \'n brief', 'Write a letter'], ['Skryf \'n brief aan \'n vriend of familielid oor iets wat jy onlangs gedoen het.', 'Write a letter to a friend or relative about something you did lately.'],
    [['Het \'n groet en \'n afsluiting', 'Has a greeting and a closing'], ['Hou by een onderwerp in paragrawe', 'Keeps to one subject in paragraphs'], ['Spelling en leestekens meestal reg', 'Spelling and punctuation mostly right'], ['Interessant en in eie woorde', 'Interesting and in their own words']]),
  // ----- English -----
  task('english', 1, 'b', 'pencil', ['Write about your weekend', 'Write about your weekend'], ['Skryf \'n paragraaf oor jou naweek in Engels. Wys dit vir jou ouer.', 'Write a paragraph about your weekend. Show it to your parent.'],
    [['Used capital letters and full stops', 'Used capital letters and full stops'], ['Wrote in complete sentences', 'Wrote in complete sentences'], ['Told what happened in the right order', 'Told what happened in the right order'], ['Neat handwriting', 'Neat handwriting']]),
  task('english', 2, 'b', 'open-book', ['Read a poem aloud', 'Read a poem aloud'], ['Lees \'n gedig in Engels hardop vir jou ouer, met uitdrukking.', 'Read this poem aloud with expression to your parent.'],
    [['Reads clearly and not too fast', 'Reads clearly and not too fast'], ['Pauses at full stops and commas', 'Pauses at full stops and commas'], ['Reads with expression', 'Reads with expression'], ['Can say what it was about', 'Can say what it was about']]),
  task('english', 3, 'b', 'speaking-head', ['Tell a story', 'Tell a story'], ['Vertel jou ouer in Engels van iets snaaks of interessants wat gebeur het.', 'Tell your parent about something funny or interesting that happened.'],
    [['Has a beginning, a middle and an end', 'Has a beginning, a middle and an end'], ['Uses whole sentences', 'Uses whole sentences'], CLEAR, ['Uses describing words', 'Uses describing words']]),
  task('english', 4, 'b', 'writing-hand', ['Spelling dictation', 'Spelling dictation'], ['Jou ouer lees tien woorde voor. Skryf dit neer en kyk saam na die spelling.', 'Your parent reads out ten words. Write them down and check the spelling together.'],
    [['At least 6 out of 10 spelt correctly', 'At least 6 out of 10 spelt correctly'], ['Capital letters used correctly', 'Capital letters used correctly'], ['Readable handwriting', 'Readable handwriting']]),
  task('english', 5, 'y', 'artist-palette', ['My favourite animal', 'My favourite animal'], ['Teken jou gunsteling-dier en skryf drie sinne daaroor in Engels.', 'Draw your favourite animal and write three sentences about it.'],
    [['The picture matches the sentences', 'The picture matches the sentences'], ['Three sentences written', 'Three sentences written'], ['Each sentence starts with a capital letter and ends with a full stop', 'Each sentence starts with a capital letter and ends with a full stop']]),
  task('english', 6, 'o', 'speech-balloon', ['Give a short talk', 'Give a short talk'], ['Berei \'n praatjie van twee minute oor iets wat jy graag doen, en gee dit aan jou ouer.', 'Prepare a two-minute talk about something you love to do and give it to your parent.'],
    [['Spoke for about two minutes', 'Spoke for about two minutes'], ['Had an opening and a closing', 'Had an opening and a closing'], CLEAR, ['Looked at the listener', 'Looked at the listener'], ['Kept to the subject', 'Kept to the subject']]),
  // ----- isiZulu -----
  task('zulu', 1, 'b', 'waving-hand', ['Groet in isiZulu', 'Greet in isiZulu'], ['Groet iemand in isiZulu: Sawubona, unjani? Wag vir die antwoord en sê dankie: Ngiyabonga.', 'Greet someone in isiZulu: Sawubona, unjani? Wait for the answer and say thank you: Ngiyabonga.'],
    [['Greets correctly (Sawubona)', 'Greets correctly (Sawubona)'], ['Asks how the person is (Unjani?)', 'Asks how the person is (Unjani?)'], ['Says thank you (Ngiyabonga)', 'Says thank you (Ngiyabonga)'], ['Speaks with confidence', 'Speaks with confidence']]),
  task('zulu', 2, 'b', 'input-numbers', ['Tel tot tien', 'Count to ten'], ['Tel van een tot tien in isiZulu: kunye, kubili, kuthathu ... en wys dit vir jou ouer.', 'Count from one to ten in isiZulu: kunye, kubili, kuthathu ... and show your parent.'],
    [['Counts 1 to 5 correctly', 'Counts 1 to 5 correctly'], ['Counts 6 to 10 correctly', 'Counts 6 to 10 correctly'], ['Pronounces the words clearly', 'Pronounces the words clearly']]),
  task('zulu', 3, 'b', 'person-standing', ['Liggaamsdele', 'Parts of the body'], ['Wys vyf dele van jou liggaam en sê hulle name in isiZulu.', 'Point to five parts of your body and say their names in isiZulu.'],
    [['Names at least three parts correctly', 'Names at least three parts correctly'], ['Names five parts', 'Names five parts'], ['Pronounces the words clearly', 'Pronounces the words clearly']]),
  task('zulu', 4, 'b', 'musical-note', ['Sing of sê \'n rympie', 'Sing or say a rhyme'], ['Leer \'n kort isiZulu-liedjie of rympie en sing dit vir jou ouer.', 'Learn a short isiZulu song or rhyme and sing it to your parent.'],
    [['Knows the words', 'Knows the words'], ['Keeps the rhythm', 'Keeps the rhythm'], ['Sings or says it with joy', 'Sings or says it with joy']]),
  task('zulu', 5, 'y', 'artist-palette', ['Kleure in isiZulu', 'Colours in isiZulu'], ['Wys vyf kleure en sê hulle name in isiZulu.', 'Show five colours and say their names in isiZulu.'],
    [['Names three colours', 'Names three colours'], ['Names five colours', 'Names five colours'], ['Pronounces the words clearly', 'Pronounces the words clearly']]),
  task('zulu', 6, 'o', 'house-with-garden', ['My gesin', 'My family'], ['Skryf vyf sinne in isiZulu oor jou gesin en lees dit vir jou ouer.', 'Write five sentences in isiZulu about your family and read them to your parent.'],
    [['Five sentences written', 'Five sentences written'], ['Words are spelt close to right', 'Words are spelt close to right'], ['Reads them aloud clearly', 'Reads them aloud clearly'], ['Sentences make sense', 'Sentences make sense']]),
  // ----- Maths -----
  task('maths', 1, 'b', 'coin', ['Tel munte en gee kleingeld', 'Count coins and give change'], ['Tel tien munte en gee kleingeld vir \'n koop. Wys vir jou ouer hoe jy dit gedoen het.', 'Count 10 coins and give change for a pretend shop. Show your parent how you did it.'],
    [['Counted the coins correctly', 'Counted the coins correctly'], ['Gave the right change', 'Gave the right change'], EXPLAIN, ['Worked without a calculator', 'Worked without a calculator']]),
  task('maths', 2, 'b', 'straight-ruler', ['Meet met \'n liniaal', 'Measure with a ruler'], ['Meet vyf dinge in die huis met \'n liniaal en skryf die lengtes neer in cm.', 'Measure five things in the house with a ruler and write the lengths down in cm.'],
    [['Starts measuring at zero', 'Starts measuring at zero'], ['Reads the ruler correctly', 'Reads the ruler correctly'], ['Writes the units (cm)', 'Writes the units (cm)'], NEAT]),
  task('maths', 3, 'b', 'alarm-clock', ['Sê die tyd', 'Tell the time'], ['Stel \'n regte horlosie op drie tye en sê vir jou ouer hoe laat dit is.', 'Set a real clock to three times and tell your parent what time it is.'],
    [['Reads the o\'clock and half past times', 'Reads the o\'clock and half past times'], ['Reads quarter past and quarter to', 'Reads quarter past and quarter to'], ['Knows where the hour hand and minute hand are', 'Knows where the hour hand and minute hand are']]),
  task('maths', 4, 'b', 'candy', ['Deel regverdig', 'Share fairly'], ['Verdeel twaalf dinge (soos pennetjies of boontjies) gelykop tussen drie mense. Verduidelik wat jy gedoen het.', 'Share twelve things (like pebbles or beans) equally between three people. Explain what you did.'],
    [['Each person gets the same', 'Each person gets the same'], ['Says the answer as a number sentence', 'Says the answer as a number sentence'], EXPLAIN]),
  task('maths', 5, 'y', 'puzzle-piece', ['Maak \'n patroon', 'Make a pattern'], ['Maak \'n patroon met blokkies of knope. Laat jou ouer sê wat volgende kom.', 'Make a pattern with blocks or buttons. Let your parent say what comes next.'],
    [['The pattern repeats', 'The pattern repeats'], ['Can say what comes next', 'Can say what comes next'], ['Can describe the pattern', 'Can describe the pattern']]),
  task('maths', 6, 'o', 'shopping-cart', ['Die kruidenierswinkel-som', 'The shopping bill'], ['Kies drie dinge uit \'n winkelpamflet. Tel die pryse bymekaar en bereken die kleingeld uit R100.', 'Choose three things from a shop brochure. Add up the prices and work out the change from R100.'],
    [['Added the prices correctly', 'Added the prices correctly'], ['Worked out the change correctly', 'Worked out the change correctly'], ['Shows the working', 'Shows the working'], ['Writes the amounts with R and cents', 'Writes the amounts with R and cents']]),
  // ----- Natural Sciences -----
  task('science', 1, 'b', 'droplet', ['Die papierhanddoek-proef', 'The paper-towel water experiment'], ['Doen die papierhanddoek-proef: sit \'n papierhanddoek se punt in water en kyk wat gebeur. Teken wat jy gesien het.', 'Do the paper-towel water experiment: put the end of a paper towel in water and watch. Draw what you saw.'],
    [['Did the experiment step by step', 'Did the experiment step by step'], ['Drew what happened', 'Drew what happened'], ['Can say what happened to the water', 'Can say what happened to the water'], ['Made a guess before starting', 'Made a guess before starting']]),
  task('science', 2, 'b', 'ice', ['Sink of dryf?', 'Sink or float?'], ['Toets tien dinge in \'n bak water. Raai eers en skryf neer wat sink en wat dryf.', 'Test ten things in a bowl of water. Guess first, then write down what sinks and what floats.'],
    [['Guessed before testing', 'Guessed before testing'], ['Tested each thing fairly', 'Tested each thing fairly'], ['Recorded the results in a list or table', 'Recorded the results in a list or table'], EXPLAIN]),
  task('science', 3, 'b', 'sun', ['Skaduwees', 'Shadows'], ['Meet \'n skaduwee soggens en middag. Wat het verander? Wys en verduidelik.', 'Measure a shadow in the morning and at noon. What changed? Show and explain.'],
    [['Measured both shadows', 'Measured both shadows'], ['Wrote the measurements down', 'Wrote the measurements down'], ['Can say how the shadow changed', 'Can say how the shadow changed'], ['Can say why (the sun moves across the sky)', 'Can say why (the sun moves across the sky)']]),
  task('science', 4, 'b', 'magnet', ['Wat trek \'n magneet?', 'What does a magnet pull?'], ['Toets met \'n magneet watter dinge in die huis aangetrek word. Maak twee lyste.', 'Use a magnet to test which things in the house are pulled. Make two lists.'],
    [['Tested at least eight things', 'Tested at least eight things'], ['Made two lists correctly', 'Made two lists correctly'], ['Can say what the magnetic things have in common', 'Can say what the magnetic things have in common']]),
  task('science', 5, 'y', 'thermometer', ['Warm en koud', 'Hot and cold'], ['Voel drie dinge en sorteer hulle in warm, louwarm en koud. Verduidelik hoekom.', 'Feel three things and sort them into hot, warm and cold. Explain why.'],
    [['Sorted three things', 'Sorted three things'], ['Used the right words', 'Used the right words'], EXPLAIN]),
  task('science', 6, 'o', 'ice', ['Watter materiaal hou ys die langste?', 'Which keeps ice longest?'], ['Toets watter materiaal (foelie, doek, papier) ys die langste hou. Skryf op wat jy gesien het.', 'Test which material (foil, cloth, paper) keeps an ice cube frozen longest. Write down what you saw.'],
    [['Made a fair test (same ice, same time)', 'Made a fair test (same ice, same time)'], ['Recorded the times', 'Recorded the times'], ['Drew a conclusion from the results', 'Drew a conclusion from the results'], ['Can explain what insulation is', 'Can explain what insulation is']]),
  // ----- Life Sciences -----
  task('biology', 1, 'b', 'seedling', ['Teken en benoem \'n plant', 'Draw and label a plant'], ['Gaan kyk na \'n regte plant. Teken dit en skryf die name van die dele by: wortel, stam, blare, blom.', 'Look at a real plant. Draw it and label the parts: root, stem, leaves, flower.'],
    [['Drew what is really there', 'Drew what is really there'], ['Labelled at least three parts correctly', 'Labelled at least three parts correctly'], ['Can say what each part does', 'Can say what each part does'], NEAT]),
  task('biology', 2, 'b', 'eyes', ['Kyk tien minute lank', 'Watch for ten minutes'], ['Sit tien minute stil buite en kyk na \'n insek of voël. Skryf drie dinge neer wat jy gesien het.', 'Sit quietly outside for ten minutes and watch an insect or a bird. Write down three things you saw.'],
    [['Watched quietly and carefully', 'Watched quietly and carefully'], ['Wrote three real observations', 'Wrote three real observations'], ['Can say where the animal lives and what it eats', 'Can say where the animal lives and what it eats']]),
  task('biology', 3, 'b', 'green-salad', ['\'n Gesonde bord', 'A healthy plate'], ['Teken \'n bord kos wat vir jou gesond is en vertel hoekom.', 'Draw a plate of food that is healthy for you and tell why.'],
    [['Has fruit or vegetables', 'Has fruit or vegetables'], ['Has food that gives energy and food that builds the body', 'Has food that gives energy and food that builds the body'], EXPLAIN]),
  task('biology', 4, 'b', 'herb', ['Kweek \'n boontjie', 'Grow a bean'], ['Plant \'n boontjie in \'n koppie met nat watte. Kyk elke dag en teken wat verander.', 'Plant a bean in a cup with wet cotton wool. Look every day and draw what changes.'],
    [['Looked after it for at least a week', 'Looked after it for at least a week'], ['Drew at least three days', 'Drew at least three days'], ['Can say what a seed needs to grow', 'Can say what a seed needs to grow']]),
  task('biology', 5, 'y', 'person-standing', ['My liggaam', 'My body'], ['Teken jouself en skryf die name van vyf dele van jou liggaam by.', 'Draw yourself and write the names of five parts of your body.'],
    [['Five parts labelled', 'Five parts labelled'], ['Labels in the right places', 'Labels in the right places'], NEAT]),
  task('biology', 6, 'o', 'fish', ['\'n Voedselketting', 'A food chain'], ['Teken \'n voedselketting van jou tuin of die veld, met pyle wat wys wie wie eet.', 'Draw a food chain from your garden or the veld, with arrows showing who eats whom.'],
    [['Starts with a plant or the sun', 'Starts with a plant or the sun'], ['Arrows point the right way', 'Arrows point the right way'], ['At least four links', 'At least four links'], EXPLAIN]),
  // ----- Technology -----
  task('technology', 1, 'b', 'building-construction', ['Bou \'n sterk toring', 'Build a strong tower'], ['Bou die hoogste toring wat jy kan uit papier en kleefband. Meet dit en wys dit vir jou ouer.', 'Build the tallest tower you can from paper and tape. Measure it and show your parent.'],
    [['Followed a plan or drew one first', 'Followed a plan or drew one first'], ['The tower stands by itself', 'The tower stands by itself'], ['Measured the height', 'Measured the height'], ['Can say what could be better', 'Can say what could be better']]),
  task('technology', 2, 'b', 'bridge-at-night', ['\'n Papierbrug', 'A paper bridge'], ['Maak \'n brug van papier tussen twee boeke. Hoeveel munte kan dit dra?', 'Make a bridge of paper between two books. How many coins can it hold?'],
    [['Folded or shaped the paper to make it stronger', 'Folded or shaped the paper to make it stronger'], ['Tested with coins and counted', 'Tested with coins and counted'], ['Improved the bridge after the first test', 'Improved the bridge after the first test']]),
  task('technology', 3, 'b', 'light-bulb', ['Ontwerp \'n uitvinding', 'Design an invention'], ['Dink aan \'n probleem by die huis. Teken \'n uitvinding wat dit oplos en verduidelik hoe dit werk.', 'Think of a problem at home. Draw an invention that solves it and explain how it works.'],
    [['Names the problem clearly', 'Names the problem clearly'], ['Drew the invention with labels', 'Drew the invention with labels'], ['Can explain how it works', 'Can explain how it works'], ['Has an idea of their own', 'Has an idea of their own']]),
  task('technology', 4, 'b', 'ship', ['Maak \'n bootjie wat dryf', 'Make a boat that floats'], ['Maak \'n bootjie wat dryf en \'n las dra. Toets dit in water.', 'Make a boat that floats and carries a load. Test it in water.'],
    [['The boat floats', 'The boat floats'], ['Carries a load (such as coins)', 'Carries a load (such as coins)'], ['Changed something to make it better', 'Changed something to make it better'], EXPLAIN]),
  task('technology', 5, 'y', 'airplane', ['Papiervliegtuig', 'Paper aeroplane'], ['Vou \'n papiervliegtuig en gooi dit drie keer. Meet hoe ver dit gaan.', 'Fold a paper aeroplane and throw it three times. Measure how far it goes.'],
    [['Folded it carefully', 'Folded it carefully'], ['Measured three throws', 'Measured three throws'], ['Can say what makes it fly further', 'Can say what makes it fly further']]),
  task('technology', 6, 'o', 'gear', ['Bou en verbeter', 'Build and improve'], ['Bou \'n eenvoudige struktuur (soos \'n stoel vir \'n speelgoedpop) en toets dit. Skryf drie verbeterings neer.', 'Build a simple structure (like a chair for a toy) and test it. Write down three improvements.'],
    [['Drew a plan first', 'Drew a plan first'], ['The structure works', 'The structure works'], ['Tested it', 'Tested it'], ['Wrote three improvements', 'Wrote three improvements']]),
  // ----- Geography -----
  task('geography', 1, 'b', 'world-map', ['Teken \'n kaart van jou kamer', 'Draw a map of your room'], ['Teken \'n kaart van jou kamer van bo af, met \'n sleutel wat wys wat elke teken beteken.', 'Draw a map of your room from above, with a key that shows what each sign means.'],
    [['Drawn from above', 'Drawn from above'], ['Has a key', 'Has a key'], ['Things are in the right places', 'Things are in the right places'], ['Has a title', 'Has a title']]),
  task('geography', 2, 'b', 'compass', ['Vind die noorde', 'Find north'], ['Gebruik die son of \'n kompas om die vier windrigtings by jou huis te vind en te wys.', 'Use the sun or a compass to find and show the four directions at your home.'],
    [['Names north, south, east and west', 'Names north, south, east and west'], ['Points to them correctly', 'Points to them correctly'], ['Can say where the sun rises and sets', 'Can say where the sun rises and sets']]),
  task('geography', 3, 'b', 'sun-behind-cloud', ['Weerdagboek', 'Weather diary'], ['Skryf drie dae lank op hoe die weer is: son, wolke, wind of reën. Teken \'n teken vir elkeen.', 'For three days write down the weather: sun, clouds, wind or rain. Draw a sign for each.'],
    [['Wrote down all three days', 'Wrote down all three days'], ['Used signs or symbols', 'Used signs or symbols'], ['Can say which day was warmest', 'Can say which day was warmest']]),
  task('geography', 4, 'b', 'house', ['Mense en plekke by my huis', 'People and places near my home'], ['Noem en wys vyf plekke naby jou huis (soos \'n skool of winkel) en sê waarvoor elkeen is.', 'Name and show five places near your home (like a school or a shop) and say what each is for.'],
    [['Names five places', 'Names five places'], ['Says what each is for', 'Says what each is for'], ['Can say how to get there', 'Can say how to get there']]),
  task('geography', 5, 'y', 'cloud-with-rain', ['Wat dra ek in die reën?', 'What do I wear in the rain?'], ['Teken wat jy dra in die son, in die reën en in die koue.', 'Draw what you wear in the sun, in the rain and in the cold.'],
    [['Three weather types drawn', 'Three weather types drawn'], ['The clothes fit the weather', 'The clothes fit the weather'], EXPLAIN]),
  task('geography', 6, 'o', 'map-of-japan', ['Vind jou dorp op die kaart', 'Find your town on the map'], ['Vind jou dorp of stad op \'n kaart van Suid-Afrika. Noem die provinsie en die provinsies daar rondom.', 'Find your town or city on a map of South Africa. Name the province and the provinces around it.'],
    [['Finds the place', 'Finds the place'], ['Names the province', 'Names the province'], ['Names the neighbouring provinces', 'Names the neighbouring provinces'], ['Can name the capital of the province', 'Can name the capital of the province']]),
  // ----- History -----
  task('history', 1, 'b', 'old-man', ['Vra iemand wat oud is', 'Ask an older person'], ['Vra \'n oupa, ouma of ander ouer mens hoe dit was toe hulle klein was. Vertel dit vir jou ouer.', 'Ask a grandparent or an older person what it was like when they were small. Tell your parent.'],
    [['Asked at least three questions', 'Asked at least three questions'], ['Can retell what they heard', 'Can retell what they heard'], ['Can say what is different from today', 'Can say what is different from today']]),
  task('history', 2, 'b', 'calendar', ['My tydlyn', 'My timeline'], ['Maak \'n tydlyn van jou lewe met minstens vyf gebeurtenisse in die regte volgorde.', 'Make a timeline of your life with at least five events in the right order.'],
    [['At least five events', 'At least five events'], ['In the right order', 'In the right order'], ['Dates or ages added', 'Dates or ages added'], NEAT]),
  task('history', 3, 'b', 'family', ['My familieboom', 'My family tree'], ['Teken jou familieboom met ten minste drie geslagte.', 'Draw your family tree with at least three generations.'],
    [['Three generations', 'Three generations'], ['Names in the right places', 'Names in the right places'], ['Can explain who is who', 'Can explain who is who']]),
  task('history', 4, 'b', 'classical-building', ['Vertel van \'n held', 'Tell about a hero'], ['Kies iemand uit ons geskiedenis (soos Nelson Mandela) en vertel wat hy of sy gedoen het.', 'Choose someone from our history (like Nelson Mandela) and tell what they did.'],
    [['Says who the person was', 'Says who the person was'], ['Tells what they did and when', 'Tells what they did and when'], ['Says why it mattered', 'Says why it mattered']]),
  task('history', 5, 'y', 'kitchen-knife', ['Toe en nou', 'Then and now'], ['Teken iets uit die ou dae en dieselfde ding vandag (soos \'n lamp of \'n telefoon).', 'Draw something from the old days and the same thing today (like a lamp or a phone).'],
    [['Both pictures drawn', 'Both pictures drawn'], ['Can say what changed', 'Can say what changed'], EXPLAIN]),
  task('history', 6, 'o', 'scroll', ['Skryf \'n kort verslag', 'Write a short report'], ['Kies \'n gebeurtenis uit die Suid-Afrikaanse geskiedenis en skryf \'n kort verslag daaroor.', 'Choose an event from South African history and write a short report about it.'],
    [['Says what happened, where and when', 'Says what happened, where and when'], ['Says why it happened', 'Says why it happened'], ['Written in own words', 'Written in own words'], ['Neat, with a title', 'Neat, with a title']]),
  // ----- Social Sciences -----
  task('social', 1, 'b', 'world-map', ['Kleur Suid-Afrika se provinsies', 'Colour the provinces of South Africa'], ['Teken Suid-Afrika en kleur die nege provinsies. Skryf die name by.', 'Draw South Africa and colour the nine provinces. Write the names.'],
    [['Nine provinces shown', 'Nine provinces shown'], ['Names in the right places', 'Names in the right places'], ['Neat colouring', 'Neat colouring']]),
  task('social', 2, 'b', 'scroll', ['Reëls en verantwoordelikhede', 'Rules and responsibilities'], ['Maak \'n plakkaat oor die reëls by die huis en wat elke persoon moet doen. Verduidelik dit.', 'Make a poster about the rules at home and what each person must do. Explain it.'],
    [['At least three rules', 'At least three rules'], ['Says why each rule is there', 'Says why each rule is there'], ['Poster is clear and neat', 'Poster is clear and neat']]),
  task('social', 3, 'b', 'party-popper', ['\'n Fees of gebruik', 'A festival or custom'], ['Leer van \'n fees of gebruik van \'n ander kultuur as joune en vertel dit vir jou ouer.', 'Learn about a festival or custom of a culture other than your own and tell your parent.'],
    [['Names the festival or custom', 'Names the festival or custom'], ['Says what people do', 'Says what people do'], ['Treats the culture with respect', 'Treats the culture with respect']]),
  task('social', 4, 'b', 'handshake', ['My gemeenskap', 'My community'], ['Praat oor drie mense wat in jou gemeenskap help (soos \'n verpleegster of onderwyser) en wat hulle doen.', 'Talk about three people who help in your community (like a nurse or a teacher) and what they do.'],
    [['Names three helpers', 'Names three helpers'], ['Says what each does', 'Says what each does'], ['Says how the community needs them', 'Says how the community needs them']]),
  task('social', 5, 'y', 'house', ['Verskillende huise', 'Different homes'], ['Teken drie soorte huise waarin mense bly en sê waarin hulle verskil.', 'Draw three kinds of homes that people live in and say how they differ.'],
    [['Three homes drawn', 'Three homes drawn'], ['Can say how they differ', 'Can say how they differ'], NEAT]),
  task('social', 6, 'o', 'classical-building', ['\'n Plek wat saak maak', 'A place that matters'], ['Kies \'n bekende plek of gebou naby jou en verduidelik waarom dit belangrik is.', 'Choose a well-known place or building near you and explain why it is important.'],
    [['Describes the place', 'Describes the place'], ['Says why it is important', 'Says why it is important'], ['Gives one fact learnt from a book or a person', 'Gives one fact learnt from a book or a person'], CLEAR]),
  // ----- Life Skills -----
  task('lifeskills', 1, 'b', 'bread', ['Maak iets te ete', 'Make something to eat'], ['Maak met hulp \'n eenvoudige toebroodjie en wys hoe jy veilig en skoon werk.', 'With help, make a simple sandwich and show how you work safely and cleanly.'],
    [['Washed hands first', 'Washed hands first'], ['Worked safely with the knife or tools', 'Worked safely with the knife or tools'], ['Tidied up afterwards', 'Tidied up afterwards'], ALONE]),
  task('lifeskills', 2, 'b', 'person-running', ['Beweeg jou liggaam', 'Move your body'], ['Doen tien hoepelsprongetjies, staan tien tellings op een been en hardloop op een plek een minuut lank.', 'Do ten star jumps, balance on one leg for a count of ten and jog on the spot for a minute.'],
    [['Did the star jumps with control', 'Did the star jumps with control'], ['Balanced for ten counts', 'Balanced for ten counts'], ['Kept going for a minute', 'Kept going for a minute'], ['Took part with a good attitude', 'Took part with a good attitude']]),
  task('lifeskills', 3, 'b', 'smiling-face-with-smiling-eyes', ['Gevoelens', 'Feelings'], ['Teken vier gesigte vir vier gevoelens. Vertel van \'n tyd toe jy elkeen gevoel het en wat jy gedoen het.', 'Draw four faces for four feelings. Tell about a time you felt each one and what you did.'],
    [['Names four feelings', 'Names four feelings'], ['Gives an example for each', 'Gives an example for each'], ['Can say what helps when feeling upset', 'Can say what helps when feeling upset']]),
  task('lifeskills', 4, 'b', 'soap', ['Was jou hande reg', 'Wash your hands properly'], ['Was jou hande vir twintig sekondes en wys die stappe: nat maak, seep, vryf, afspoel, afdroog.', 'Wash your hands for twenty seconds and show the steps: wet, soap, rub, rinse, dry.'],
    [['Washed for 20 seconds', 'Washed for 20 seconds'], ['Washed between fingers and under nails', 'Washed between fingers and under nails'], ['Can say when we must wash our hands', 'Can say when we must wash our hands']]),
  task('lifeskills', 5, 'y', 'house', ['Pak jou kamer op', 'Tidy your room'], ['Pak jou kamer op: speelgoed in die mandjie, klere in die kas.', 'Tidy your room: toys in the basket, clothes in the cupboard.'],
    [['Everything put away', 'Everything put away'], ['Did it without being reminded', 'Did it without being reminded'], NEAT]),
  task('lifeskills', 6, 'o', 'green-salad', ['Beplan \'n gesonde week', 'Plan a healthy week'], ['Beplan middagetes vir vyf dae wat gesond en bekostigbaar is. Wys dit vir jou ouer.', 'Plan lunches for five days that are healthy and affordable. Show your parent.'],
    [['Five days planned', 'Five days planned'], ['Meals are balanced (fruit or vegetables, energy, building food)', 'Meals are balanced (fruit or vegetables, energy, building food)'], ['Thought about cost', 'Thought about cost'], EXPLAIN]),
  // ----- Creative Arts -----
  task('arts', 1, 'b', 'artist-palette', ['Skilder met drie kleure', 'Paint with three colours'], ['Skilder \'n prentjie met net drie kleure en meng ten minste een nuwe kleur.', 'Paint a picture with only three colours and mix at least one new colour.'],
    [['Used only three colours plus mixes', 'Used only three colours plus mixes'], ['Mixed a new colour', 'Mixed a new colour'], ['Filled the page', 'Filled the page'], ['Can say what the picture shows', 'Can say what the picture shows']]),
  task('arts', 2, 'b', 'musical-note', ['Sing \'n liedjie', 'Sing a song'], ['Sing \'n liedjie uit jou kop vir jou ouer.', 'Sing a song from memory to your parent.'],
    [['Knows the words', 'Knows the words'], ['Keeps a steady beat', 'Keeps a steady beat'], ['Sings loud enough with confidence', 'Sings loud enough with confidence']]),
  task('arts', 3, 'b', 'scissors', ['Maak \'n collage', 'Make a collage'], ['Maak \'n collage van tydskrifpapier en gom. Kies \'n tema.', 'Make a collage from magazine paper and glue. Choose a theme.'],
    [['Has a theme', 'Has a theme'], ['Pieces are cut and stuck neatly', 'Pieces are cut and stuck neatly'], ['Uses colours and shapes with care', 'Uses colours and shapes with care'], ['Can talk about the choices made', 'Can talk about the choices made']]),
  task('arts', 4, 'b', 'drum', ['Speel \'n ritme', 'Play a rhythm'], ['Klap of trommel \'n ritme met vier tellings en herhaal dit. Laat jou ouer jou naboots.', 'Clap or drum a rhythm of four counts and repeat it. Let your parent copy you.'],
    [['Keeps the beat', 'Keeps the beat'], ['The rhythm repeats', 'The rhythm repeats'], ['Their own idea', 'Their own idea']]),
  task('arts', 5, 'y', 'crayon', ['Vingerverf-patroon', 'A finger-paint pattern'], ['Maak \'n patroon met vingerverf of kryte.', 'Make a pattern with finger paint or crayons.'],
    [['The pattern repeats', 'The pattern repeats'], ['Colours chosen with care', 'Colours chosen with care'], ['Page filled', 'Page filled']]),
  task('arts', 6, 'o', 'framed-picture', ['Teken drie voorwerpe', 'Draw three objects'], ['Rangskik drie voorwerpe en teken hulle met skadu en skakering.', 'Arrange three objects and draw them with shading.'],
    [['Objects are the right size to each other', 'Objects are the right size to each other'], ['Uses light and dark shading', 'Uses light and dark shading'], ['Looked carefully at the objects', 'Looked carefully at the objects'], NEAT]),
  // ----- Thinking -----
  task('thinking', 1, 'b', 'puzzle-piece', ['Los \'n raaisel op', 'Solve a riddle'], ['Kry \'n raaisel van jou ouer, los dit op en verduidelik hoe jy daaraan gedink het.', 'Get a riddle from your parent, solve it and explain how you thought about it.'],
    [['Solved it or came close', 'Solved it or came close'], ['Explains the steps of thinking', 'Explains the steps of thinking'], ['Kept trying when it was hard', 'Kept trying when it was hard']]),
  task('thinking', 2, 'b', 'triangular-ruler', ['Maak figure met vorms', 'Build with shapes'], ['Maak met stukke karton \'n tangram of \'n prentjie van vorms en wys dit.', 'Make a tangram or a picture of shapes from pieces of card and show it.'],
    [['Used all the pieces', 'Used all the pieces'], ['Made a picture that can be recognised', 'Made a picture that can be recognised'], EXPLAIN]),
  task('thinking', 3, 'b', 'chess-pawn', ['Speel en verduidelik', 'Play and explain'], ['Speel \'n bordspeletjie met jou ouer (soos skaak of dambord) en verduidelik een skuif.', 'Play a board game with your parent (such as chess or draughts) and explain one move.'],
    [['Knows the rules', 'Knows the rules'], ['Thinks ahead before moving', 'Thinks ahead before moving'], ['Explains one move with a reason', 'Explains one move with a reason'], ['Plays fairly and kindly', 'Plays fairly and kindly']]),
  task('thinking', 4, 'b', 'memo', ['Skryf die stappe', 'Write the steps'], ['Skryf die stappe neer om \'n toebroodjie te maak, in die regte volgorde. Laat jou ouer dit uitvoer.', 'Write down the steps for making a sandwich in the right order. Let your parent follow them.'],
    [['Steps are in the right order', 'Steps are in the right order'], ['Nothing important is missing', 'Nothing important is missing'], ['Each step is clear', 'Each step is clear']]),
  task('thinking', 5, 'y', 'magnifying-glass-tilted-left', ['Watter een pas nie?', 'Which one does not belong?'], ['Kies vyf dinge in die huis waarvan vier saamhoort. Laat jou ouer raai wat nie pas nie en hoekom.', 'Choose five things in the house where four belong together. Let your parent guess which does not belong and why.'],
    [['Four belong together for a good reason', 'Four belong together for a good reason'], ['The odd one is clear', 'The odd one is clear'], EXPLAIN]),
  task('thinking', 6, 'o', 'brain', ['Maak \'n raaisel vir iemand anders', 'Make a puzzle for someone else'], ['Maak jou eie raaisel of doolhof vir jou ouer om op te los. Maak seker dat dit \'n antwoord het.', 'Make your own riddle or maze for your parent to solve. Make sure it has an answer.'],
    [['The puzzle can be solved', 'The puzzle can be solved'], ['Has a clue or a clear question', 'Has a clue or a clear question'], ['Is an original idea', 'Is an original idea'], ['Can explain the answer', 'Can explain the answer']]),
  // ----- Bible -----
  task('bible', 1, 'b', 'open-book', ['Vertel \'n Bybelstorie', 'Retell a Bible story'], ['Vertel \'n Bybelstorie in jou eie woorde vir jou ouer.', 'Retell a Bible story in your own words to your parent.'],
    [['Tells the story in the right order', 'Tells the story in the right order'], ['Names the main people', 'Names the main people'], ['Says what the story teaches', 'Says what the story teaches'], CLEAR]),
  task('bible', 2, 'b', 'bookmark', ['Leer \'n vers uit jou kop', 'Learn a verse by heart'], ['Leer \'n kort Bybelvers uit jou kop en sê dit vir jou ouer.', 'Learn a short Bible verse by heart and say it to your parent.'],
    [['Says the words correctly', 'Says the words correctly'], ['Says where it is found in the Bible', 'Says where it is found in the Bible'], ['Can say what it means', 'Can say what it means']]),
  task('bible', 3, 'b', 'artist-palette', ['Teken \'n Bybeltoneel', 'Draw a Bible scene'], ['Teken \'n toneel uit \'n Bybelstorie en verduidelik wat daar gebeur.', 'Draw a scene from a Bible story and explain what is happening.'],
    [['The picture shows the story', 'The picture shows the story'], ['Has the main people in it', 'Has the main people in it'], EXPLAIN]),
  task('bible', 4, 'b', 'folded-hands', ['Dankie-lys', 'A thank-you list'], ['Skryf of sê tien dinge waarvoor jy dankbaar is en vertel waarom.', 'Write or say ten things you are thankful for and tell why.'],
    [['Ten things named', 'Ten things named'], ['Gives a reason for some', 'Gives a reason for some'], ['Thinks of other people too', 'Thinks of other people too']]),
  task('bible', 5, 'y', 'performing-arts', ['Speel die storie', 'Act out the story'], ['Speel \'n Bybelstorie saam met iemand uit, sonder prentjies.', 'Act out a Bible story with someone, without pictures.'],
    [['Acts the main events', 'Acts the main events'], ['Knows who is who', 'Knows who is who'], ['Takes part with joy', 'Takes part with joy']]),
  task('bible', 6, 'o', 'memo', ['Wat leer die storie my?', 'What does the story teach me?'], ['Lees \'n Bybelstorie en skryf op wat dit jou leer en hoe jy dit kan doen.', 'Read a Bible story and write what it teaches you and how you can live it.'],
    [['Retells the story briefly', 'Retells the story briefly'], ['Says what it teaches', 'Says what it teaches'], ['Gives one thing they will do', 'Gives one thing they will do'], ['Written clearly in own words', 'Written clearly in own words']]),
];

export const taskById = (id: string): OfflineTask | undefined => TASKS.find((x) => x.id === id);

/** The tasks of a subject for an age band, in the order a child meets them. */
export const tasksFor = (subject: MarkSubject, age: string): OfflineTask[] => TASKS.filter((x) => x.subject === subject && (x.ages as string[]).includes(age));

/** Everything a child hears or reads of the tasks (titles and instructions), for the voice clips. */
export function offlineTaskClips(lang: 'af' | 'en'): string[] {
  return TASKS.flatMap((x) => [x.title[lang], x.say[lang]]);
}
