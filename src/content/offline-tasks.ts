// Offline tasks: work from the school curriculum (CAPS) that an app cannot mark: speaking, reading aloud
// to a person, longer writing, experiments, presentations and physical activities. The child sees the
// task on the island of its subject and does it away from the screen; the parent then marks it against a
// RUBRIC of three to five criteria (Not yet 0, Almost 1, Yes 2 each) in the parents' area.
// The words for the child (title and instruction) are spoken by the recorded voice, so they are voice clips
// (see offlineTaskClips, used by src/voice/phrases.ts).
//
// To add a task: add a line to TASKS below. `age`: 'b' = both age bands, 'y' = 6–8 only, 'o' = 9–11 only.
import { normGrade } from '../levels';
import type { MarkSubject } from '../marks/subjects';
import { ALONE, CLEAR, EXPLAIN, NEAT, type C, type OfflineTask } from './offline-tasks-kit';
import { AFRIKAANS_TASKS } from './offline-tasks-afrikaans';
import { ENGLISH_TASKS } from './offline-tasks-english';
import { MATHS_TASKS } from './offline-tasks-maths';
import { SCIENCE_TASKS } from './offline-tasks-science';
import { BIOLOGY_TASKS } from './offline-tasks-biology';
import { TECHNOLOGY_TASKS } from './offline-tasks-technology';
import { HISTORY_TASKS } from './offline-tasks-history';
import { GEOGRAPHY_TASKS } from './offline-tasks-geography';
import { SOCIAL_TASKS } from './offline-tasks-social';
import { LIFESKILLS_TASKS } from './offline-tasks-lifeskills';
import { ARTS_TASKS } from './offline-tasks-arts';

export type { Criterion, OfflineTask, TaskAge } from './offline-tasks-kit';

const AGES = { b: ['6-8', '9-11'], y: ['6-8'], o: ['9-11'] } as const;
/** (the first 84 tasks have no CAPS reference; a grade stands for their age band) */
const GRADE = { b: 3, y: 2, o: 5 } as const;

function task(subject: MarkSubject, n: number, age: keyof typeof AGES, pic: string, title: C, say: C, rubric: C[]): OfflineTask {
  return {
    id: `${subject}-${n}`,
    subject,
    ages: [...AGES[age]],
    grade: GRADE[age],
    pic,
    title: { af: title[0], en: title[1] },
    say: { af: say[0], en: say[1] },
    rubric: rubric.map(([af, en], i) => ({ id: `c${i + 1}`, text: { af, en } })),
    caps: [],
  };
}

const FIRST_TASKS: OfflineTask[] = [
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
  task('english', 1, 'b', 'pencil', ['Skryf in Engels oor jou naweek', 'Write about your weekend'], ['Skryf \'n paragraaf oor jou naweek in Engels. Wys dit vir jou ouer.', 'Write a paragraph about your weekend. Show it to your parent.'],
    [['Het hoofletters en punte gebruik', 'Used capital letters and full stops'], ['Het in volledige sinne geskryf', 'Wrote in complete sentences'], ['Het vertel wat gebeur het, in die regte volgorde', 'Told what happened in the right order'], ['Netjiese handskrif', 'Neat handwriting']]),
  task('english', 2, 'b', 'open-book', ['Lees \'n Engelse gedig hardop', 'Read a poem aloud'], ['Lees \'n gedig in Engels hardop vir jou ouer, met uitdrukking.', 'Read this poem aloud with expression to your parent.'],
    [['Lees duidelik en nie te vinnig nie', 'Reads clearly and not too fast'], ['Hou stil by punte en kommas', 'Pauses at full stops and commas'], ['Lees met uitdrukking', 'Reads with expression'], ['Kan sê waaroor dit gegaan het', 'Can say what it was about']]),
  task('english', 3, 'b', 'speaking-head', ['Vertel \'n storie in Engels', 'Tell a story'], ['Vertel jou ouer in Engels van iets snaaks of interessants wat gebeur het.', 'Tell your parent about something funny or interesting that happened.'],
    [['Het \'n begin, \'n middel en \'n einde', 'Has a beginning, a middle and an end'], ['Gebruik hele sinne', 'Uses whole sentences'], CLEAR, ['Gebruik beskrywende woorde', 'Uses describing words']]),
  task('english', 4, 'b', 'writing-hand', ['Spelling-diktee in Engels', 'Spelling dictation'], ['Jou ouer lees tien woorde voor. Skryf dit neer en kyk saam na die spelling.', 'Your parent reads out ten words. Write them down and check the spelling together.'],
    [['Ten minste 6 uit 10 reg gespel', 'At least 6 out of 10 spelt correctly'], ['Hoofletters reg gebruik', 'Capital letters used correctly'], ['Leesbare handskrif', 'Readable handwriting']]),
  task('english', 5, 'y', 'artist-palette', ['My gunsteling-dier', 'My favourite animal'], ['Teken jou gunsteling-dier en skryf drie sinne daaroor in Engels.', 'Draw your favourite animal and write three sentences about it.'],
    [['Die prentjie pas by die sinne', 'The picture matches the sentences'], ['Drie sinne geskryf', 'Three sentences written'], ['Elke sin begin met \'n hoofletter en eindig met \'n punt', 'Each sentence starts with a capital letter and ends with a full stop']]),
  task('english', 6, 'o', 'speech-balloon', ['Hou \'n kort praatjie', 'Give a short talk'], ['Berei \'n praatjie van twee minute oor iets wat jy graag doen, en gee dit aan jou ouer.', 'Prepare a two-minute talk about something you love to do and give it to your parent.'],
    [['Het ongeveer twee minute gepraat', 'Spoke for about two minutes'], ['Het \'n inleiding en \'n afsluiting gehad', 'Had an opening and a closing'], CLEAR, ['Het na die luisteraar gekyk', 'Looked at the listener'], ['Het by die onderwerp gebly', 'Kept to the subject']]),
  // ----- isiZulu -----
  task('zulu', 1, 'b', 'waving-hand', ['Groet in isiZulu', 'Greet in isiZulu'], ['Groet iemand in isiZulu: Sawubona, unjani? Wag vir die antwoord en sê dankie: Ngiyabonga.', 'Greet someone in isiZulu: Sawubona, unjani? Wait for the answer and say thank you: Ngiyabonga.'],
    [['Groet reg (Sawubona)', 'Greets correctly (Sawubona)'], ['Vra hoe die persoon is (Unjani?)', 'Asks how the person is (Unjani?)'], ['Sê dankie (Ngiyabonga)', 'Says thank you (Ngiyabonga)'], ['Praat met selfvertroue', 'Speaks with confidence']]),
  task('zulu', 2, 'b', 'input-numbers', ['Tel tot tien', 'Count to ten'], ['Tel van een tot tien in isiZulu: kunye, kubili, kuthathu ... en wys dit vir jou ouer.', 'Count from one to ten in isiZulu: kunye, kubili, kuthathu ... and show your parent.'],
    [['Tel 1 tot 5 reg', 'Counts 1 to 5 correctly'], ['Tel 6 tot 10 reg', 'Counts 6 to 10 correctly'], ['Spreek die woorde duidelik uit', 'Pronounces the words clearly']]),
  task('zulu', 3, 'b', 'person-standing', ['Liggaamsdele', 'Parts of the body'], ['Wys vyf dele van jou liggaam en sê hulle name in isiZulu.', 'Point to five parts of your body and say their names in isiZulu.'],
    [['Noem ten minste drie dele reg', 'Names at least three parts correctly'], ['Noem vyf dele', 'Names five parts'], ['Spreek die woorde duidelik uit', 'Pronounces the words clearly']]),
  task('zulu', 4, 'b', 'musical-note', ['Sing of sê \'n rympie', 'Sing or say a rhyme'], ['Leer \'n kort isiZulu-liedjie of rympie en sing dit vir jou ouer.', 'Learn a short isiZulu song or rhyme and sing it to your parent.'],
    [['Ken die woorde', 'Knows the words'], ['Hou die ritme', 'Keeps the rhythm'], ['Sing of sê dit met vreugde', 'Sings or says it with joy']]),
  task('zulu', 5, 'y', 'artist-palette', ['Kleure in isiZulu', 'Colours in isiZulu'], ['Wys vyf kleure en sê hulle name in isiZulu.', 'Show five colours and say their names in isiZulu.'],
    [['Noem drie kleure', 'Names three colours'], ['Noem vyf kleure', 'Names five colours'], ['Spreek die woorde duidelik uit', 'Pronounces the words clearly']]),
  task('zulu', 6, 'o', 'house-with-garden', ['My gesin', 'My family'], ['Skryf vyf sinne in isiZulu oor jou gesin en lees dit vir jou ouer.', 'Write five sentences in isiZulu about your family and read them to your parent.'],
    [['Vyf sinne geskryf', 'Five sentences written'], ['Woorde is amper reg gespel', 'Words are spelt close to right'], ['Lees dit duidelik hardop', 'Reads them aloud clearly'], ['Sinne maak sin', 'Sentences make sense']]),
  // ----- Maths -----
  task('maths', 1, 'b', 'coin', ['Tel munte en gee kleingeld', 'Count coins and give change'], ['Tel tien munte en gee kleingeld vir \'n koop. Wys vir jou ouer hoe jy dit gedoen het.', 'Count 10 coins and give change for a pretend shop. Show your parent how you did it.'],
    [['Het die munte reg getel', 'Counted the coins correctly'], ['Het die regte kleingeld gegee', 'Gave the right change'], EXPLAIN, ['Sonder sakrekenaar gewerk', 'Worked without a calculator']]),
  task('maths', 2, 'b', 'straight-ruler', ['Meet met \'n liniaal', 'Measure with a ruler'], ['Meet vyf dinge in die huis met \'n liniaal en skryf die lengtes neer in cm.', 'Measure five things in the house with a ruler and write the lengths down in cm.'],
    [['Begin by nul meet', 'Starts measuring at zero'], ['Lees die liniaal reg', 'Reads the ruler correctly'], ['Skryf die eenhede (cm)', 'Writes the units (cm)'], NEAT]),
  task('maths', 3, 'b', 'alarm-clock', ['Sê die tyd', 'Tell the time'], ['Stel \'n regte horlosie op drie tye en sê vir jou ouer hoe laat dit is.', 'Set a real clock to three times and tell your parent what time it is.'],
    [['Lees die heel- en halfuur-tye', 'Reads the o\'clock and half past times'], ['Lees kwart oor en kwart voor', 'Reads quarter past and quarter to'], ['Weet waar die uurwyser en minuutwyser is', 'Knows where the hour hand and minute hand are']]),
  task('maths', 4, 'b', 'candy', ['Deel regverdig', 'Share fairly'], ['Verdeel twaalf dinge (soos pennetjies of boontjies) gelykop tussen drie mense. Verduidelik wat jy gedoen het.', 'Share twelve things (like pebbles or beans) equally between three people. Explain what you did.'],
    [['Elke persoon kry ewe veel', 'Each person gets the same'], ['Sê die antwoord as \'n getallesin', 'Says the answer as a number sentence'], EXPLAIN]),
  task('maths', 5, 'y', 'puzzle-piece', ['Maak \'n patroon', 'Make a pattern'], ['Maak \'n patroon met blokkies of knope. Laat jou ouer sê wat volgende kom.', 'Make a pattern with blocks or buttons. Let your parent say what comes next.'],
    [['Die patroon herhaal', 'The pattern repeats'], ['Kan sê wat volgende kom', 'Can say what comes next'], ['Kan die patroon beskryf', 'Can describe the pattern']]),
  task('maths', 6, 'o', 'shopping-cart', ['Die kruidenierswinkel-som', 'The shopping bill'], ['Kies drie dinge uit \'n winkelpamflet. Tel die pryse bymekaar en bereken die kleingeld uit R100.', 'Choose three things from a shop brochure. Add up the prices and work out the change from R100.'],
    [['Het die pryse reg bymekaargetel', 'Added the prices correctly'], ['Het die kleingeld reg bereken', 'Worked out the change correctly'], ['Wys die berekening', 'Shows the working'], ['Skryf die bedrae met R en sent', 'Writes the amounts with R and cents']]),
  // ----- Natural Sciences -----
  task('science', 1, 'b', 'droplet', ['Die papierhanddoek-proef', 'The paper-towel water experiment'], ['Doen die papierhanddoek-proef: sit \'n papierhanddoek se punt in water en kyk wat gebeur. Teken wat jy gesien het.', 'Do the paper-towel water experiment: put the end of a paper towel in water and watch. Draw what you saw.'],
    [['Het die proef stap vir stap gedoen', 'Did the experiment step by step'], ['Het geteken wat gebeur het', 'Drew what happened'], ['Kan sê wat met die water gebeur het', 'Can say what happened to the water'], ['Het geraai voor die begin', 'Made a guess before starting']]),
  task('science', 2, 'b', 'ice', ['Sink of dryf?', 'Sink or float?'], ['Toets tien dinge in \'n bak water. Raai eers en skryf neer wat sink en wat dryf.', 'Test ten things in a bowl of water. Guess first, then write down what sinks and what floats.'],
    [['Het geraai voor die toets', 'Guessed before testing'], ['Het elke ding regverdig getoets', 'Tested each thing fairly'], ['Het die uitslae in \'n lys of tabel neergeskryf', 'Recorded the results in a list or table'], EXPLAIN]),
  task('science', 3, 'b', 'sun', ['Skaduwees', 'Shadows'], ['Meet \'n skaduwee soggens en middag. Wat het verander? Wys en verduidelik.', 'Measure a shadow in the morning and at noon. What changed? Show and explain.'],
    [['Het albei skaduwees gemeet', 'Measured both shadows'], ['Het die mates neergeskryf', 'Wrote the measurements down'], ['Kan sê hoe die skaduwee verander het', 'Can say how the shadow changed'], ['Kan sê hoekom (die son beweeg oor die lug)', 'Can say why (the sun moves across the sky)']]),
  task('science', 4, 'b', 'magnet', ['Wat trek \'n magneet?', 'What does a magnet pull?'], ['Toets met \'n magneet watter dinge in die huis aangetrek word. Maak twee lyste.', 'Use a magnet to test which things in the house are pulled. Make two lists.'],
    [['Het ten minste agt dinge getoets', 'Tested at least eight things'], ['Het twee lyste reg gemaak', 'Made two lists correctly'], ['Kan sê wat die magnetiese dinge gemeen het', 'Can say what the magnetic things have in common']]),
  task('science', 5, 'y', 'thermometer', ['Warm en koud', 'Hot and cold'], ['Voel drie dinge en sorteer hulle in warm, louwarm en koud. Verduidelik hoekom.', 'Feel three things and sort them into hot, warm and cold. Explain why.'],
    [['Het drie dinge gesorteer', 'Sorted three things'], ['Het die regte woorde gebruik', 'Used the right words'], EXPLAIN]),
  task('science', 6, 'o', 'ice', ['Watter materiaal hou ys die langste?', 'Which keeps ice longest?'], ['Toets watter materiaal (foelie, doek, papier) ys die langste hou. Skryf op wat jy gesien het.', 'Test which material (foil, cloth, paper) keeps an ice cube frozen longest. Write down what you saw.'],
    [['Het \'n regverdige toets gedoen (dieselfde ys, dieselfde tyd)', 'Made a fair test (same ice, same time)'], ['Het die tye neergeskryf', 'Recorded the times'], ['Het \'n gevolgtrekking uit die uitslae gemaak', 'Drew a conclusion from the results'], ['Kan verduidelik wat isolasie is', 'Can explain what insulation is']]),
  // ----- Life Sciences -----
  task('biology', 1, 'b', 'seedling', ['Teken en benoem \'n plant', 'Draw and label a plant'], ['Gaan kyk na \'n regte plant. Teken dit en skryf die name van die dele by: wortel, stam, blare, blom.', 'Look at a real plant. Draw it and label the parts: root, stem, leaves, flower.'],
    [['Het geteken wat regtig daar is', 'Drew what is really there'], ['Het ten minste drie dele reg benoem', 'Labelled at least three parts correctly'], ['Kan sê wat elke deel doen', 'Can say what each part does'], NEAT]),
  task('biology', 2, 'b', 'eyes', ['Kyk tien minute lank', 'Watch for ten minutes'], ['Sit tien minute stil buite en kyk na \'n insek of voël. Skryf drie dinge neer wat jy gesien het.', 'Sit quietly outside for ten minutes and watch an insect or a bird. Write down three things you saw.'],
    [['Het stil en mooi gekyk', 'Watched quietly and carefully'], ['Het drie ware waarnemings neergeskryf', 'Wrote three real observations'], ['Kan sê waar die dier bly en wat dit eet', 'Can say where the animal lives and what it eats']]),
  task('biology', 3, 'b', 'green-salad', ['\'n Gesonde bord', 'A healthy plate'], ['Teken \'n bord kos wat vir jou gesond is en vertel hoekom.', 'Draw a plate of food that is healthy for you and tell why.'],
    [['Het vrugte of groente', 'Has fruit or vegetables'], ['Het kos wat energie gee en kos wat die liggaam bou', 'Has food that gives energy and food that builds the body'], EXPLAIN]),
  task('biology', 4, 'b', 'herb', ['Kweek \'n boontjie', 'Grow a bean'], ['Plant \'n boontjie in \'n koppie met nat watte. Kyk elke dag en teken wat verander.', 'Plant a bean in a cup with wet cotton wool. Look every day and draw what changes.'],
    [['Het ten minste \'n week daarna omgesien', 'Looked after it for at least a week'], ['Het ten minste drie dae geteken', 'Drew at least three days'], ['Kan sê wat \'n saad nodig het om te groei', 'Can say what a seed needs to grow']]),
  task('biology', 5, 'y', 'person-standing', ['My liggaam', 'My body'], ['Teken jouself en skryf die name van vyf dele van jou liggaam by.', 'Draw yourself and write the names of five parts of your body.'],
    [['Vyf dele benoem', 'Five parts labelled'], ['Name op die regte plekke', 'Labels in the right places'], NEAT]),
  task('biology', 6, 'o', 'fish', ['\'n Voedselketting', 'A food chain'], ['Teken \'n voedselketting van jou tuin of die veld, met pyle wat wys wie wie eet.', 'Draw a food chain from your garden or the veld, with arrows showing who eats whom.'],
    [['Begin met \'n plant of die son', 'Starts with a plant or the sun'], ['Pyle wys die regte kant toe', 'Arrows point the right way'], ['Ten minste vier skakels', 'At least four links'], EXPLAIN]),
  // ----- Technology -----
  task('technology', 1, 'b', 'building-construction', ['Bou \'n sterk toring', 'Build a strong tower'], ['Bou die hoogste toring wat jy kan uit papier en kleefband. Meet dit en wys dit vir jou ouer.', 'Build the tallest tower you can from paper and tape. Measure it and show your parent.'],
    [['Het \'n plan gevolg of eers een geteken', 'Followed a plan or drew one first'], ['Die toring staan self', 'The tower stands by itself'], ['Het die hoogte gemeet', 'Measured the height'], ['Kan sê wat beter kon wees', 'Can say what could be better']]),
  task('technology', 2, 'b', 'bridge-at-night', ['\'n Papierbrug', 'A paper bridge'], ['Maak \'n brug van papier tussen twee boeke. Hoeveel munte kan dit dra?', 'Make a bridge of paper between two books. How many coins can it hold?'],
    [['Het die papier gevou of gevorm om dit sterker te maak', 'Folded or shaped the paper to make it stronger'], ['Met munte getoets en getel', 'Tested with coins and counted'], ['Het die brug ná die eerste toets verbeter', 'Improved the bridge after the first test']]),
  task('technology', 3, 'b', 'light-bulb', ['Ontwerp \'n uitvinding', 'Design an invention'], ['Dink aan \'n probleem by die huis. Teken \'n uitvinding wat dit oplos en verduidelik hoe dit werk.', 'Think of a problem at home. Draw an invention that solves it and explain how it works.'],
    [['Noem die probleem duidelik', 'Names the problem clearly'], ['Het die uitvinding met name geteken', 'Drew the invention with labels'], ['Kan verduidelik hoe dit werk', 'Can explain how it works'], ['Het \'n eie idee', 'Has an idea of their own']]),
  task('technology', 4, 'b', 'ship', ['Maak \'n bootjie wat dryf', 'Make a boat that floats'], ['Maak \'n bootjie wat dryf en \'n las dra. Toets dit in water.', 'Make a boat that floats and carries a load. Test it in water.'],
    [['Die bootjie dryf', 'The boat floats'], ['Dra \'n las (soos munte)', 'Carries a load (such as coins)'], ['Het iets verander om dit beter te maak', 'Changed something to make it better'], EXPLAIN]),
  task('technology', 5, 'y', 'airplane', ['Papiervliegtuig', 'Paper aeroplane'], ['Vou \'n papiervliegtuig en gooi dit drie keer. Meet hoe ver dit gaan.', 'Fold a paper aeroplane and throw it three times. Measure how far it goes.'],
    [['Het dit versigtig gevou', 'Folded it carefully'], ['Het drie gooie gemeet', 'Measured three throws'], ['Kan sê wat dit verder laat vlieg', 'Can say what makes it fly further']]),
  task('technology', 6, 'o', 'gear', ['Bou en verbeter', 'Build and improve'], ['Bou \'n eenvoudige struktuur (soos \'n stoel vir \'n speelgoedpop) en toets dit. Skryf drie verbeterings neer.', 'Build a simple structure (like a chair for a toy) and test it. Write down three improvements.'],
    [['Het eers \'n plan geteken', 'Drew a plan first'], ['Die struktuur werk', 'The structure works'], ['Het dit getoets', 'Tested it'], ['Het drie verbeterings neergeskryf', 'Wrote three improvements']]),
  // ----- Geography -----
  task('geography', 1, 'b', 'world-map', ['Teken \'n kaart van jou kamer', 'Draw a map of your room'], ['Teken \'n kaart van jou kamer van bo af, met \'n sleutel wat wys wat elke teken beteken.', 'Draw a map of your room from above, with a key that shows what each sign means.'],
    [['Van bo af geteken', 'Drawn from above'], ['Het \'n sleutel', 'Has a key'], ['Dinge is op die regte plekke', 'Things are in the right places'], ['Het \'n opskrif', 'Has a title']]),
  task('geography', 2, 'b', 'compass', ['Vind die noorde', 'Find north'], ['Gebruik die son of \'n kompas om die vier windrigtings by jou huis te vind en te wys.', 'Use the sun or a compass to find and show the four directions at your home.'],
    [['Noem noord, suid, oos en wes', 'Names north, south, east and west'], ['Wys reg soontoe', 'Points to them correctly'], ['Kan sê waar die son opkom en ondergaan', 'Can say where the sun rises and sets']]),
  task('geography', 3, 'b', 'sun-behind-cloud', ['Weerdagboek', 'Weather diary'], ['Skryf drie dae lank op hoe die weer is: son, wolke, wind of reën. Teken \'n teken vir elkeen.', 'For three days write down the weather: sun, clouds, wind or rain. Draw a sign for each.'],
    [['Het al drie dae neergeskryf', 'Wrote down all three days'], ['Het tekens of simbole gebruik', 'Used signs or symbols'], ['Kan sê watter dag die warmste was', 'Can say which day was warmest']]),
  task('geography', 4, 'b', 'house', ['Mense en plekke by my huis', 'People and places near my home'], ['Noem en wys vyf plekke naby jou huis (soos \'n skool of winkel) en sê waarvoor elkeen is.', 'Name and show five places near your home (like a school or a shop) and say what each is for.'],
    [['Noem vyf plekke', 'Names five places'], ['Sê waarvoor elkeen is', 'Says what each is for'], ['Kan sê hoe om daar te kom', 'Can say how to get there']]),
  task('geography', 5, 'y', 'cloud-with-rain', ['Wat dra ek in die reën?', 'What do I wear in the rain?'], ['Teken wat jy dra in die son, in die reën en in die koue.', 'Draw what you wear in the sun, in the rain and in the cold.'],
    [['Drie soorte weer geteken', 'Three weather types drawn'], ['Die klere pas by die weer', 'The clothes fit the weather'], EXPLAIN]),
  task('geography', 6, 'o', 'map-of-japan', ['Vind jou dorp op die kaart', 'Find your town on the map'], ['Vind jou dorp of stad op \'n kaart van Suid-Afrika. Noem die provinsie en die provinsies daar rondom.', 'Find your town or city on a map of South Africa. Name the province and the provinces around it.'],
    [['Vind die plek', 'Finds the place'], ['Noem die provinsie', 'Names the province'], ['Noem die buurprovinsies', 'Names the neighbouring provinces'], ['Kan die hoofstad van die provinsie noem', 'Can name the capital of the province']]),
  // ----- History -----
  task('history', 1, 'b', 'old-man', ['Vra iemand wat oud is', 'Ask an older person'], ['Vra \'n oupa, ouma of ander ouer mens hoe dit was toe hulle klein was. Vertel dit vir jou ouer.', 'Ask a grandparent or an older person what it was like when they were small. Tell your parent.'],
    [['Het ten minste drie vrae gevra', 'Asked at least three questions'], ['Kan oorvertel wat hulle gehoor het', 'Can retell what they heard'], ['Kan sê wat anders is as vandag', 'Can say what is different from today']]),
  task('history', 2, 'b', 'calendar', ['My tydlyn', 'My timeline'], ['Maak \'n tydlyn van jou lewe met minstens vyf gebeurtenisse in die regte volgorde.', 'Make a timeline of your life with at least five events in the right order.'],
    [['Ten minste vyf gebeurtenisse', 'At least five events'], ['In die regte volgorde', 'In the right order'], ['Datums of ouderdomme bygevoeg', 'Dates or ages added'], NEAT]),
  task('history', 3, 'b', 'family', ['My familieboom', 'My family tree'], ['Teken jou familieboom met ten minste drie geslagte.', 'Draw your family tree with at least three generations.'],
    [['Drie geslagte', 'Three generations'], ['Name op die regte plekke', 'Names in the right places'], ['Kan verduidelik wie wie is', 'Can explain who is who']]),
  task('history', 4, 'b', 'classical-building', ['Vertel van \'n held', 'Tell about a hero'], ['Kies iemand uit ons geskiedenis (soos Nelson Mandela) en vertel wat hy of sy gedoen het.', 'Choose someone from our history (like Nelson Mandela) and tell what they did.'],
    [['Sê wie die persoon was', 'Says who the person was'], ['Vertel wat hulle gedoen het en wanneer', 'Tells what they did and when'], ['Sê hoekom dit saak gemaak het', 'Says why it mattered']]),
  task('history', 5, 'y', 'kitchen-knife', ['Toe en nou', 'Then and now'], ['Teken iets uit die ou dae en dieselfde ding vandag (soos \'n lamp of \'n telefoon).', 'Draw something from the old days and the same thing today (like a lamp or a phone).'],
    [['Albei prentjies geteken', 'Both pictures drawn'], ['Kan sê wat verander het', 'Can say what changed'], EXPLAIN]),
  task('history', 6, 'o', 'scroll', ['Skryf \'n kort verslag', 'Write a short report'], ['Kies \'n gebeurtenis uit die Suid-Afrikaanse geskiedenis en skryf \'n kort verslag daaroor.', 'Choose an event from South African history and write a short report about it.'],
    [['Sê wat gebeur het, waar en wanneer', 'Says what happened, where and when'], ['Sê hoekom dit gebeur het', 'Says why it happened'], ['In eie woorde geskryf', 'Written in own words'], ['Netjies, met \'n opskrif', 'Neat, with a title']]),
  // ----- Social Sciences -----
  task('social', 1, 'b', 'world-map', ['Kleur Suid-Afrika se provinsies', 'Colour the provinces of South Africa'], ['Teken Suid-Afrika en kleur die nege provinsies. Skryf die name by.', 'Draw South Africa and colour the nine provinces. Write the names.'],
    [['Nege provinsies gewys', 'Nine provinces shown'], ['Name op die regte plekke', 'Names in the right places'], ['Netjiese kleurwerk', 'Neat colouring']]),
  task('social', 2, 'b', 'scroll', ['Reëls en verantwoordelikhede', 'Rules and responsibilities'], ['Maak \'n plakkaat oor die reëls by die huis en wat elke persoon moet doen. Verduidelik dit.', 'Make a poster about the rules at home and what each person must do. Explain it.'],
    [['Ten minste drie reëls', 'At least three rules'], ['Sê hoekom elke reël daar is', 'Says why each rule is there'], ['Plakkaat is duidelik en netjies', 'Poster is clear and neat']]),
  task('social', 3, 'b', 'party-popper', ['\'n Fees of gebruik', 'A festival or custom'], ['Leer van \'n fees of gebruik van \'n ander kultuur as joune en vertel dit vir jou ouer.', 'Learn about a festival or custom of a culture other than your own and tell your parent.'],
    [['Noem die fees of gebruik', 'Names the festival or custom'], ['Sê wat mense doen', 'Says what people do'], ['Behandel die kultuur met respek', 'Treats the culture with respect']]),
  task('social', 4, 'b', 'handshake', ['My gemeenskap', 'My community'], ['Praat oor drie mense wat in jou gemeenskap help (soos \'n verpleegster of onderwyser) en wat hulle doen.', 'Talk about three people who help in your community (like a nurse or a teacher) and what they do.'],
    [['Noem drie helpers', 'Names three helpers'], ['Sê wat elkeen doen', 'Says what each does'], ['Sê hoe die gemeenskap hulle nodig het', 'Says how the community needs them']]),
  task('social', 5, 'y', 'house', ['Verskillende huise', 'Different homes'], ['Teken drie soorte huise waarin mense bly en sê waarin hulle verskil.', 'Draw three kinds of homes that people live in and say how they differ.'],
    [['Drie huise geteken', 'Three homes drawn'], ['Kan sê hoe hulle verskil', 'Can say how they differ'], NEAT]),
  task('social', 6, 'o', 'classical-building', ['\'n Plek wat saak maak', 'A place that matters'], ['Kies \'n bekende plek of gebou naby jou en verduidelik waarom dit belangrik is.', 'Choose a well-known place or building near you and explain why it is important.'],
    [['Beskryf die plek', 'Describes the place'], ['Sê hoekom dit belangrik is', 'Says why it is important'], ['Gee een feit wat uit \'n boek of by iemand geleer is', 'Gives one fact learnt from a book or a person'], CLEAR]),
  // ----- Life Skills -----
  task('lifeskills', 1, 'b', 'bread', ['Maak iets te ete', 'Make something to eat'], ['Maak met hulp \'n eenvoudige toebroodjie en wys hoe jy veilig en skoon werk.', 'With help, make a simple sandwich and show how you work safely and cleanly.'],
    [['Het eers hande gewas', 'Washed hands first'], ['Het veilig met die mes of gereedskap gewerk', 'Worked safely with the knife or tools'], ['Het daarna opgeruim', 'Tidied up afterwards'], ALONE]),
  task('lifeskills', 2, 'b', 'person-running', ['Beweeg jou liggaam', 'Move your body'], ['Doen tien hoepelsprongetjies, staan tien tellings op een been en hardloop op een plek een minuut lank.', 'Do ten star jumps, balance on one leg for a count of ten and jog on the spot for a minute.'],
    [['Het die hoepelsprongetjies beheersd gedoen', 'Did the star jumps with control'], ['Tien tellings lank gebalanseer', 'Balanced for ten counts'], ['Het \'n minuut lank volgehou', 'Kept going for a minute'], ['Het met \'n goeie gesindheid deelgeneem', 'Took part with a good attitude']]),
  task('lifeskills', 3, 'b', 'smiling-face-with-smiling-eyes', ['Gevoelens', 'Feelings'], ['Teken vier gesigte vir vier gevoelens. Vertel van \'n tyd toe jy elkeen gevoel het en wat jy gedoen het.', 'Draw four faces for four feelings. Tell about a time you felt each one and what you did.'],
    [['Noem vier gevoelens', 'Names four feelings'], ['Gee \'n voorbeeld van elkeen', 'Gives an example for each'], ['Kan sê wat help as jy ontsteld voel', 'Can say what helps when feeling upset']]),
  task('lifeskills', 4, 'b', 'soap', ['Was jou hande reg', 'Wash your hands properly'], ['Was jou hande vir twintig sekondes en wys die stappe: nat maak, seep, vryf, afspoel, afdroog.', 'Wash your hands for twenty seconds and show the steps: wet, soap, rub, rinse, dry.'],
    [['Het 20 sekondes lank gewas', 'Washed for 20 seconds'], ['Het tussen die vingers en onder die naels gewas', 'Washed between fingers and under nails'], ['Kan sê wanneer ons hande moet was', 'Can say when we must wash our hands']]),
  task('lifeskills', 5, 'y', 'house', ['Pak jou kamer op', 'Tidy your room'], ['Pak jou kamer op: speelgoed in die mandjie, klere in die kas.', 'Tidy your room: toys in the basket, clothes in the cupboard.'],
    [['Alles weggepak', 'Everything put away'], ['Het dit gedoen sonder om onthou te word', 'Did it without being reminded'], NEAT]),
  task('lifeskills', 6, 'o', 'green-salad', ['Beplan \'n gesonde week', 'Plan a healthy week'], ['Beplan middagetes vir vyf dae wat gesond en bekostigbaar is. Wys dit vir jou ouer.', 'Plan lunches for five days that are healthy and affordable. Show your parent.'],
    [['Vyf dae beplan', 'Five days planned'], ['Etes is gebalanseerd (vrugte of groente, energie, bouvoedsel)', 'Meals are balanced (fruit or vegetables, energy, building food)'], ['Oor koste gedink', 'Thought about cost'], EXPLAIN]),
  // ----- Creative Arts -----
  task('arts', 1, 'b', 'artist-palette', ['Skilder met drie kleure', 'Paint with three colours'], ['Skilder \'n prentjie met net drie kleure en meng ten minste een nuwe kleur.', 'Paint a picture with only three colours and mix at least one new colour.'],
    [['Net drie kleure en mengsels gebruik', 'Used only three colours plus mixes'], ['Het \'n nuwe kleur gemeng', 'Mixed a new colour'], ['Het die bladsy gevul', 'Filled the page'], ['Kan sê wat die prentjie wys', 'Can say what the picture shows']]),
  task('arts', 2, 'b', 'musical-note', ['Sing \'n liedjie', 'Sing a song'], ['Sing \'n liedjie uit jou kop vir jou ouer.', 'Sing a song from memory to your parent.'],
    [['Ken die woorde', 'Knows the words'], ['Hou \'n bestendige maat', 'Keeps a steady beat'], ['Sing hard genoeg met selfvertroue', 'Sings loud enough with confidence']]),
  task('arts', 3, 'b', 'scissors', ['Maak \'n collage', 'Make a collage'], ['Maak \'n collage van tydskrifpapier en gom. Kies \'n tema.', 'Make a collage from magazine paper and glue. Choose a theme.'],
    [['Het \'n tema', 'Has a theme'], ['Stukke is netjies uitgesny en vasgeplak', 'Pieces are cut and stuck neatly'], ['Gebruik kleure en vorms met sorg', 'Uses colours and shapes with care'], ['Kan praat oor die keuses wat gemaak is', 'Can talk about the choices made']]),
  task('arts', 4, 'b', 'drum', ['Speel \'n ritme', 'Play a rhythm'], ['Klap of trommel \'n ritme met vier tellings en herhaal dit. Laat jou ouer jou naboots.', 'Clap or drum a rhythm of four counts and repeat it. Let your parent copy you.'],
    [['Hou die maat', 'Keeps the beat'], ['Die ritme herhaal', 'The rhythm repeats'], ['Hulle eie idee', 'Their own idea']]),
  task('arts', 5, 'y', 'crayon', ['Vingerverf-patroon', 'A finger-paint pattern'], ['Maak \'n patroon met vingerverf of kryte.', 'Make a pattern with finger paint or crayons.'],
    [['Die patroon herhaal', 'The pattern repeats'], ['Kleure met sorg gekies', 'Colours chosen with care'], ['Bladsy gevul', 'Page filled']]),
  task('arts', 6, 'o', 'framed-picture', ['Teken drie voorwerpe', 'Draw three objects'], ['Rangskik drie voorwerpe en teken hulle met skadu en skakering.', 'Arrange three objects and draw them with shading.'],
    [['Voorwerpe is die regte grootte teenoor mekaar', 'Objects are the right size to each other'], ['Gebruik ligte en donker skakering', 'Uses light and dark shading'], ['Het mooi na die voorwerpe gekyk', 'Looked carefully at the objects'], NEAT]),
  // ----- Thinking -----
  task('thinking', 1, 'b', 'puzzle-piece', ['Los \'n raaisel op', 'Solve a riddle'], ['Kry \'n raaisel van jou ouer, los dit op en verduidelik hoe jy daaraan gedink het.', 'Get a riddle from your parent, solve it and explain how you thought about it.'],
    [['Het dit opgelos of amper', 'Solved it or came close'], ['Verduidelik die stappe van die denke', 'Explains the steps of thinking'], ['Het aangehou probeer toe dit moeilik was', 'Kept trying when it was hard']]),
  task('thinking', 2, 'b', 'triangular-ruler', ['Maak figure met vorms', 'Build with shapes'], ['Maak met stukke karton \'n tangram of \'n prentjie van vorms en wys dit.', 'Make a tangram or a picture of shapes from pieces of card and show it.'],
    [['Het al die stukke gebruik', 'Used all the pieces'], ['Het \'n prentjie gemaak wat mens kan herken', 'Made a picture that can be recognised'], EXPLAIN]),
  task('thinking', 3, 'b', 'chess-pawn', ['Speel en verduidelik', 'Play and explain'], ['Speel \'n bordspeletjie met jou ouer (soos skaak of dambord) en verduidelik een skuif.', 'Play a board game with your parent (such as chess or draughts) and explain one move.'],
    [['Ken die reëls', 'Knows the rules'], ['Dink vooruit voor hy of sy skuif', 'Thinks ahead before moving'], ['Verduidelik een skuif met \'n rede', 'Explains one move with a reason'], ['Speel regverdig en vriendelik', 'Plays fairly and kindly']]),
  task('thinking', 4, 'b', 'memo', ['Skryf die stappe', 'Write the steps'], ['Skryf die stappe neer om \'n toebroodjie te maak, in die regte volgorde. Laat jou ouer dit uitvoer.', 'Write down the steps for making a sandwich in the right order. Let your parent follow them.'],
    [['Stappe is in die regte volgorde', 'Steps are in the right order'], ['Niks belangriks ontbreek nie', 'Nothing important is missing'], ['Elke stap is duidelik', 'Each step is clear']]),
  task('thinking', 5, 'y', 'magnifying-glass-tilted-left', ['Watter een pas nie?', 'Which one does not belong?'], ['Kies vyf dinge in die huis waarvan vier saamhoort. Laat jou ouer raai wat nie pas nie en hoekom.', 'Choose five things in the house where four belong together. Let your parent guess which does not belong and why.'],
    [['Vier hoort saam om \'n goeie rede', 'Four belong together for a good reason'], ['Die een wat nie pas nie is duidelik', 'The odd one is clear'], EXPLAIN]),
  task('thinking', 6, 'o', 'brain', ['Maak \'n raaisel vir iemand anders', 'Make a puzzle for someone else'], ['Maak jou eie raaisel of doolhof vir jou ouer om op te los. Maak seker dat dit \'n antwoord het.', 'Make your own riddle or maze for your parent to solve. Make sure it has an answer.'],
    [['Die raaisel kan opgelos word', 'The puzzle can be solved'], ['Het \'n leidraad of \'n duidelike vraag', 'Has a clue or a clear question'], ['Is \'n oorspronklike idee', 'Is an original idea'], ['Kan die antwoord verduidelik', 'Can explain the answer']]),
  // ----- Bible -----
  task('bible', 1, 'b', 'open-book', ['Vertel \'n Bybelstorie', 'Retell a Bible story'], ['Vertel \'n Bybelstorie in jou eie woorde vir jou ouer.', 'Retell a Bible story in your own words to your parent.'],
    [['Vertel die storie in die regte volgorde', 'Tells the story in the right order'], ['Noem die hoofmense', 'Names the main people'], ['Sê wat die storie leer', 'Says what the story teaches'], CLEAR]),
  task('bible', 2, 'b', 'bookmark', ['Leer \'n vers uit jou kop', 'Learn a verse by heart'], ['Leer \'n kort Bybelvers uit jou kop en sê dit vir jou ouer.', 'Learn a short Bible verse by heart and say it to your parent.'],
    [['Sê die woorde reg', 'Says the words correctly'], ['Sê waar dit in die Bybel staan', 'Says where it is found in the Bible'], ['Kan sê wat dit beteken', 'Can say what it means']]),
  task('bible', 3, 'b', 'artist-palette', ['Teken \'n Bybeltoneel', 'Draw a Bible scene'], ['Teken \'n toneel uit \'n Bybelstorie en verduidelik wat daar gebeur.', 'Draw a scene from a Bible story and explain what is happening.'],
    [['Die prentjie wys die storie', 'The picture shows the story'], ['Het die hoofmense daarin', 'Has the main people in it'], EXPLAIN]),
  task('bible', 4, 'b', 'folded-hands', ['Dankie-lys', 'A thank-you list'], ['Skryf of sê tien dinge waarvoor jy dankbaar is en vertel waarom.', 'Write or say ten things you are thankful for and tell why.'],
    [['Tien dinge genoem', 'Ten things named'], ['Gee vir sommige \'n rede', 'Gives a reason for some'], ['Dink ook aan ander mense', 'Thinks of other people too']]),
  task('bible', 5, 'y', 'performing-arts', ['Speel die storie', 'Act out the story'], ['Speel \'n Bybelstorie saam met iemand uit, sonder prentjies.', 'Act out a Bible story with someone, without pictures.'],
    [['Speel die hoofgebeure', 'Acts the main events'], ['Weet wie wie is', 'Knows who is who'], ['Neem met vreugde deel', 'Takes part with joy']]),
  task('bible', 6, 'o', 'memo', ['Wat leer die storie my?', 'What does the story teach me?'], ['Lees \'n Bybelstorie en skryf op wat dit jou leer en hoe jy dit kan doen.', 'Read a Bible story and write what it teaches you and how you can live it.'],
    [['Vertel die storie kortliks oor', 'Retells the story briefly'], ['Sê wat dit leer', 'Says what it teaches'], ['Noem een ding wat hulle sal doen', 'Gives one thing they will do'], ['Duidelik in eie woorde geskryf', 'Written clearly in own words']]),
];

/** Every task of the library: the first 84, then the files of the subjects. */
export const TASKS: OfflineTask[] = [
  ...FIRST_TASKS,
  ...AFRIKAANS_TASKS,
  ...ENGLISH_TASKS,
  ...MATHS_TASKS,
  ...SCIENCE_TASKS,
  ...BIOLOGY_TASKS,
  ...TECHNOLOGY_TASKS,
  ...HISTORY_TASKS,
  ...GEOGRAPHY_TASKS,
  ...SOCIAL_TASKS,
  ...LIFESKILLS_TASKS,
  ...ARTS_TASKS,
];

export const taskById = (id: string): OfflineTask | undefined => TASKS.find((x) => x.id === id);

/**
 * The tasks of a subject for an age band, in the order a child meets them: the grades of the band take
 * turns (grade 1, 2, 3, 1, 2, 3 ...), so that a child of any age in the band meets work of every grade.
 */
export function tasksFor(subject: MarkSubject, band: string): OfflineTask[] {
  // Grade 1 meets the tasks made for Grade 1; Grades 2-3 those of the first age band, Grades 4-7 those of the second
  const g = normGrade(band);
  const mine = TASKS.filter((x) => x.subject === subject && (g === '1' ? x.grade <= 1 : (x.ages as string[]).includes(g === '2-3' ? '6-8' : '9-11')));
  const byGrade = new Map<number, OfflineTask[]>();
  for (const x of mine) byGrade.set(x.grade, [...(byGrade.get(x.grade) ?? []), x]);
  const lists = [...byGrade.entries()].sort((a, b) => a[0] - b[0]).map(([, l]) => l);
  const out: OfflineTask[] = [];
  for (let i = 0; out.length < mine.length; i++) for (const l of lists) if (i < l.length) out.push(l[i]);
  return out;
}

/** Everything a child hears or reads of the tasks (titles and instructions), for the voice clips. */
export function offlineTaskClips(lang: 'af' | 'en'): string[] {
  return TASKS.flatMap((x) => [x.title[lang], x.say[lang]]);
}
