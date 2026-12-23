// The short lessons the tutor gives before each activity. Every line is voiced
// (each one becomes a voice clip), so children who cannot read yet can follow.
// A picture is described in a small text form, drawn by src/tutor.ts:
//   pic:red-apple*3   three of a picture
//   big:3 + 2         large text
//   clock:3:30        a clock face showing that time
//   arrow             an arrow
// Several parts on one picture are joined with "|".
import type { Lang } from '../i18n';
import { WRITING_LESSONS } from '../games/cursive/say';

export interface Step {
  af: string;
  en: string;
  show: string;
}

const s = (af: string, en: string, show: string): Step => ({ af, en, show });

const APPLES = (n: number) => `pic:red-apple*${n}`;

export const LESSONS: Record<string, Step[]> = {
  ...WRITING_LESSONS,
  zooquiz: [
    s('Dit is die dieretuin-vrae. Ek vra \'n vraag oor diere.', 'This is the zoo questions game. I ask a question about animals.', 'pic:glowing-star'),
    s('Luister mooi en tik op die regte antwoord. Elke regte antwoord gee geld vir jou dieretuin!', 'Listen carefully and tap the right answer. Every right answer earns money for your zoo!', 'pic:glowing-star'),
  ],
  letters: [
    s('Kyk hoe die letter geskryf word. Begin by die nommer een.', 'Look at how the letter is written. Start at the number one.', 'big:A'),
    s('Sleep jou vinger of pen stadig langs die lyn, in die rigting van die pyltjie.', 'Slowly drag your finger or pen along the line, the way the arrow points.', 'big:A|arrow'),
    s('As jy by die verkeerde plek begin, wys ek jou waar om te begin. Probeer maar weer!', 'If you start in the wrong place, I will show you where to begin. Just try again!', 'pic:glowing-star'),
  ],
  digits: [
    s('Kyk hoe die syfer geskryf word. Begin by die stippel.', 'Look at how the number is written. Start at the dot.', 'big:3'),
    s('Sleep jou vinger stadig langs die lyn, die pyltjie pad volg.', 'Slowly drag your finger along the line, following the arrow.', 'big:3|arrow'),
  ],
  first: [
    s('Ek wys vir jou \'n prentjie. Luister na die woord.', 'I show you a picture. Listen to the word.', 'pic:soccer-ball'),
    s('Watter letter is die eerste in die woord? Bal begin met b.', 'Which letter comes first in the word? Ball starts with b.', 'big:b|big:all'),
    s('Tik op die regte letter.', 'Tap the right letter.', 'big:a  b  c'),
  ],
  last: [
    s('Ek wys vir jou \'n prentjie. Luister na die woord.', 'I show you a picture. Listen to the word.', 'pic:soccer-ball'),
    s('Watter letter is die laaste in die woord? Bal eindig met l.', 'Which letter comes last in the word? Ball ends with l.', 'big:bal|big:l'),
    s('Tik op die regte letter.', 'Tap the right letter.', 'big:k  l  m'),
  ],
  build: [
    s('Hier is \'n prentjie. Bou die woord met die letters.', 'Here is a picture. Build the word with the letters.', 'pic:cat'),
    s('Tik op die letters in die regte volgorde. Kat is k, a, t.', 'Tap the letters in the right order. Cat is c, a, t.', 'big:c  a  t'),
  ],
  write: [
    s('Die hele woord staan vaag op die skerm. Jy skryf dit oor, een letter na die ander.', 'The whole word is faint on the screen. You trace it, one letter after the other.', 'big:cat'),
    s('Volg die nommers en die pyltjies in een slag.', 'Follow the numbers and the arrows in one go.', 'big:cat|arrow'),
  ],
  seek: [
    s('Ek sê die naam van iets. Kyk mooi in die prentjie en raak dit met jou vinger. Dit kan \'n bal wees, of \'n skêr, of \'n bank!', 'I say the name of something. Look closely at the picture and touch it with your finger. It might be a ball, or scissors, or a bench!', 'pic:soccer-ball|pic:scissors'),
    s('Soms is dit groot en maklik. Later is daar baie klein goed, en iets kan half agter iets anders wegkruip.', 'Sometimes it is big and easy. Later there are many small things, and something can hide half behind something else.', 'pic:magnifying-glass-tilted-left'),
    s('As jy verkeerd raak, probeer net weer. Ek wys jou waar dit is as jy dit nie kan kry nie.', 'If you touch the wrong thing, just try again. I show you where it is if you cannot find it.', 'pic:eyes'),
  ],
  seek2: [
    s('Twee kinders soek dieselfde ding, elkeen in sy eie prentjie. Wie dit eerste raak, kry die punt!', 'Two children look for the same thing, each in their own picture. Whoever touches it first gets the point!', 'pic:soccer-ball|pic:eyes'),
    s('Raak jy verkeerd, moet jy \'n bietjie wag. Dus nie almal aanraak nie!', 'If you touch the wrong thing, you must wait a moment. So do not touch everything!', 'pic:magnifying-glass-tilted-left'),
  ],
  common: [
    s('Hier is drie prentjies. Wat het hulle almal gemeen? Appel, lemoen en waatlemoen is almal vrugte.', 'Here are three pictures. What do they all have in common? Apple, orange and watermelon are all fruit.', 'pic:red-apple|pic:tangerine|pic:watermelon'),
    s('Spel die woord met die letterblokkies. Net sommige van die letters is nodig!', 'Spell the word with the letter blocks. Only some of the letters are needed!', 'big:f r u i t|big:q x z'),
    s('As jy vasval, druk Wenk. Dan sit ek die volgende letter vir jou. Maar elke wenk gee jou dertig persent minder punte.', 'If you get stuck, press Hint. Then I put the next letter in for you. But every hint gives you thirty percent fewer points.', 'big:f _ _ _ _'),
  ],
  freehand: [
    s('Ek sê \'n woord. Skryf dit self op die lyntjies, een letter na die ander.', 'I say a word. Write it yourself on the lines, one letter after the other.', 'big:kat'),
    s('Laat \'n bietjie spasie tussen die letters. Druk Klaar as jy klaar is, dan lees ek wat jy geskryf het.', 'Leave a little space between the letters. Press Done when you are finished, then I read what you wrote.', 'big:k a t'),
    s('As ek \'n letter nie kan lees nie, wys ek dit in rooi. Vee uit en probeer weer!', 'If I cannot read a letter, I show it in red. Wipe it out and try again!', 'pic:pen'),
  ],
  search: [
    s('Daar is woorde weggesteek tussen die letters. Die lys wys watter woorde jy moet soek.', 'Words are hidden among the letters. The list shows which words you must find.', 'big:s o n|pic:magnifying-glass-tilted-right'),
    s('Sit jou vinger op die eerste letter van \'n woord en trek dit oor die letters tot by die laaste een. Dan streep ek die woord deur.', 'Put your finger on the first letter of a word and drag it over the letters to the last one. Then I cross the word out.', 'big:k a t|arrow'),
    s('Woorde loop soms skuins of agteruit. Soek ook ander woorde wat nie op die lys is nie: jy kry bonuspunte daarvoor!', 'Words sometimes run slanting or backwards. Look for other words that are not on the list too: you get bonus points for them!', 'pic:glowing-star'),
  ],
  learn: [
    s('Hier leer jy om diere en dinge te teken. Kyk aan die linkerkant hoe dit gedoen word.', 'Here you learn to draw animals and things. Look on the left to see how it is done.', 'pic:pencil|pic:cat'),
    s('Ek wys een stap op \'n slag. Teken dit self aan die regterkant. Daar is geen lyne om oor te trek nie!', 'I show one step at a time. Draw it yourself on the right. There are no lines to trace!', 'pic:pencil|arrow|pic:cat'),
    s('Het jy \'n fout gemaak? Tik op die ongedaan-knoppie om die laaste lyn weg te vee.', 'Made a mistake? Tap the undo button to take back the last line.', 'pic:eraser'),
  ],
  colour: [
    s('Kies \'n prent om in te kleur. Daar is honderde!', 'Choose a picture to colour in. There are hundreds!', 'pic:artist-palette|pic:unicorn|pic:racing-car'),
    s('Kies \'n kleur en tik op \'n deel van die prent. Dan vul ek dit vir jou in.', 'Choose a colour and tap a part of the picture. Then I fill it in for you.', 'pic:artist-palette|arrow|pic:red-apple'),
    s('Jy kan ook met die kwas verf. Die ongedaan-knoppie vee die laaste ding weg.', 'You can also paint with the brush. The undo button takes back the last thing.', 'pic:paintbrush'),
  ],
  sketch: [
    s('Hier kan jy teken wat jy wil. Kies \'n kleur en sleep jou vinger.', 'Here you can draw whatever you like. Choose a colour and drag your finger.', 'pic:paintbrush|pic:artist-palette'),
    s('Die ongedaan-knoppie vee die laaste lyn weg, en die uitveër vee uit wat jy wil.', 'The undo button takes back the last line, and the rubber rubs out what you want.', 'pic:eraser'),
  ],
  body: [
    s('Ons leer van ons liggaam. Ek noem \'n deel en jy tik op die regte prentjie.', 'We learn about our body. I name a part and you tap the right picture.', 'pic:anatomical-heart|pic:lungs|pic:brain'),
    s('Later vra ek wat \'n deel doen. Watter deel pomp die bloed? Die hart!', 'Later I ask what a part does. Which part pumps the blood? The heart!', 'pic:anatomical-heart'),
  ],
  nature: [
    s('Ons leer van plante en diere. Ek noem iets en jy tik op die regte prentjie.', 'We learn about plants and animals. I name something and you tap the right picture.', 'pic:honeybee|pic:butterfly|pic:tulip'),
    s('Later vra ek vrae. Wat maak bye? Heuning!', 'Later I ask questions. What do bees make? Honey!', 'pic:honeybee'),
  ],
  space: [
    s('Ons gaan die ruimte verken. Ek noem iets en jy tik op die regte prentjie.', 'We are going to explore space. I name something and you tap the right picture.', 'pic:ringed-planet|pic:rocket|pic:full-moon'),
    s('Later vra ek vrae oor die planete en die sterre.', 'Later I ask questions about the planets and the stars.', 'pic:star'),
  ],
  cars: [
    s('Ons leer van motors. Ek noem \'n deel en jy tik op die regte prentjie.', 'We learn about cars. I name a part and you tap the right picture.', 'pic:automobile|pic:wheel|pic:fuel-pump'),
    s('Later vra ek wat die dele doen. Waarmee keer ons die motor? Met die remme!', 'Later I ask what the parts do. What do we use to stop the car? The brakes!', 'pic:automobile'),
  ],
  geo: [
    s('Elke land het sy eie vlag. Ek noem \'n land en jy tik op sy vlag.', 'Every country has its own flag. I name a country and you tap its flag.', 'pic:world-map|pic:glowing-star'),
    s('Later vra ek vrae oor lande, vastelande en hoofstede. Op watter vasteland woon ons? Afrika!', 'Later I ask questions about countries, continents and capitals. Which continent do we live on? Africa!', 'pic:globe-showing-europe-africa'),
  ],
  count: [
    s('Ek wys vir jou \'n paar dinge. Tel hulle saam met my. Een, twee, drie.', 'I show you some things. Count them with me. One, two, three.', APPLES(3)),
    s('Wys met jou vinger na elkeen terwyl jy tel, sodat jy niks misgaan nie.', 'Point at each one with your finger while you count, so you do not miss any.', APPLES(3)),
    s('Kies dan die syfer wat by die getal pas.', 'Then choose the number that fits.', 'big:1  2  3'),
  ],
  compare: [
    s('Kyk na die twee groepe. Watter groep het meer?', 'Look at the two groups. Which group has more?', APPLES(5) + '|big: |' + APPLES(2)),
    s('Tel albei. Vyf is meer as twee.', 'Count both. Five is more than two.', 'big:5 > 2'),
    s('Tik op die groep met die meeste, of die minste, soos ek vra.', 'Tap the group with the most, or the fewest, as I ask.', 'pic:balance-scale'),
  ],
  plus: [
    s('Plus beteken ons sit twee groepe bymekaar. Hier is twee appels en drie appels.', 'Plus means we put two groups together. Here are two apples and three apples.', APPLES(2) + '|big:+|' + APPLES(3)),
    s('Tel nou almal saam: een, twee, drie, vier, vyf. Twee plus drie is vyf.', 'Now count them all: one, two, three, four, five. Two plus three is five.', 'big:2 + 3 = 5'),
    s('Min beteken ons vat weg. Daar is vyf appels en twee word deurgekruis.', 'Minus means we take away. There are five apples and two are crossed out.', APPLES(5) + '|big:- 2'),
    s('Tel net die appels wat oor is. Vyf min twee is drie.', 'Count only the apples that are left. Five minus two is three.', 'big:5 - 2 = 3'),
  ],
  sums: [
    s('Hier kry jy \'n som. Kyk eers watter teken daar is: plus, min of maal.', 'Here you get a sum. First look at the sign: plus, minus or times.', 'big:7 + 5'),
    s('Plus maak groter. Sewe plus vyf is twaalf. Jy kan op jou vingers tel.', 'Plus makes it bigger. Seven plus five is twelve. You can count on your fingers.', 'big:7 + 5 = 12'),
    s('Min maak kleiner. Twaalf min vyf is sewe.', 'Minus makes it smaller. Twelve minus five is seven.', 'big:12 - 5 = 7'),
  ],
  tables: [
    s('Maal beteken dieselfde getal weer en weer by mekaar sit. Drie maal twee is twee, vier, ses.', 'Times means adding the same number again and again. Three times two is two, four, six.', 'big:3 x 2 = 6'),
    s('Kies \'n tafel en oefen dit. Hoe meer jy oefen, hoe vinniger word jy!', 'Choose a table and practise it. The more you practise, the faster you get!', 'pic:multiply'),
  ],
  fractions: [
    s('\'n Breuk is \'n deel van iets. Hier is \'n pizza in twee gelyke stukke.', 'A fraction is a part of something. Here is a pizza in two equal pieces.', 'pic:pizza'),
    s('Een stuk van twee is \'n half. Een stuk van vier is \'n kwart.', 'One piece out of two is a half. One piece out of four is a quarter.', 'big:1/2  1/4'),
  ],
  clock: [
    s('\'n Horlosie het twee wysers. Die kort blou wyser wys die uur.', 'A clock has two hands. The short blue hand shows the hour.', 'clock:3:00'),
    s('Die lang oranje wyser wys die minute. Kyk hoe dit rondgaan.', 'The long orange hand shows the minutes. Watch it go round.', 'clock:3:00>3:59'),
    s('As die lang wyser reguit op wys, na die twaalf, is dit presies die uur. Hier is die kort wyser by drie. Dit is drie-uur.', 'When the long hand points straight up, to the twelve, it is exactly the hour. Here the short hand is at three. It is three o\'clock.', 'clock:3:00'),
    s('As die lang wyser reguit af wys, na die ses, is dit half. Hier is dit half vier.', 'When the long hand points straight down, to the six, it is half past. Here it is half past three.', 'clock:3:30'),
    s('Wys die lang wyser na die drie, dan is dit kwart oor. Hier is dit kwart oor drie.', 'When the long hand points to the three, it is quarter past. Here it is quarter past three.', 'clock:3:15'),
    s('Wys die lang wyser na die nege, dan is dit kwart voor. Hier is dit kwart voor vier.', 'When the long hand points to the nine, it is quarter to. Here it is quarter to four.', 'clock:3:45'),
    s('Elke getal op die horlosie is vyf minute verder. By die een is dit vyf oor. By die twee is dit tien oor.', 'Every number on the clock is five minutes further. At the one it is five past. At the two it is ten past.', 'clock:3:10'),
  ],
  money: [
    s('Elke muntstuk en nota het \'n waarde. Tel hulle bymekaar om te sien hoeveel geld daar is.', 'Every coin and note has a value. Add them up to see how much money there is.', 'pic:coin*3'),
    s('Begin met die grootste, en tel dan aan met die kleiner een.', 'Start with the biggest, then keep counting with the smaller ones.', 'pic:coin*3'),
  ],
  stories: [
    s('Ek vertel \'n storie met getalle. Luister mooi en onthou die getalle.', 'I tell a story with numbers. Listen well and remember the numbers.', 'pic:speech-balloon'),
    s('Besluit of jy moet bytel of wegvat. Kies dan die antwoord.', 'Decide whether to add or to take away. Then choose the answer.', 'big:?  + / -'),
  ],
  puzzles: [
    s('Hier is \'n raaisel met getalle. Een deel is weg, en ons soek dit.', 'Here is a puzzle with numbers. One part is missing, and we are looking for it.', 'big:3 + ? = 5'),
    s('Dink: wat moet ek by drie sit om by vyf uit te kom? Twee!', 'Think: what must I add to three to get to five? Two!', 'big:3 + 2 = 5'),
  ],
  find: [
    s('Kyk mooi na al die prentjies. Een van hulle is soos die ander een.', 'Look closely at all the pictures. One of them matches the other one.', 'pic:red-apple*2|pic:banana'),
    s('Soek die een wat anders is, of die een wat dieselfde is, soos ek vra. Tik daarop.', 'Find the one that is different, or the same, as I ask. Tap it.', 'pic:magnifying-glass-tilted-left'),
  ],
  odd: [
    s('Hier is \'n paar prentjies. Almal pas bymekaar, behalwe een.', 'Here are some pictures. They all belong together, except one.', 'pic:red-apple*2|pic:banana|pic:dog'),
    s('Tik op die een wat nie daar hoort nie. Die hond is nie kos nie!', 'Tap the one that does not belong. The dog is not food!', 'pic:dog'),
  ],
  sort: [
    s('Hier is dinge wat in groepe verdeel moet word. Sleep elkeen na die regte plek.', 'Here are things that must be sorted into groups. Drag each one to the right place.', 'pic:red-apple|pic:dog|pic:cat'),
    s('Vrugte by vrugte, diere by diere. Dink aan wat dieselfde is.', 'Fruit with fruit, animals with animals. Think about what is the same.', 'pic:card-file-box'),
  ],
  memory: [
    s('Die kaartjies is toe. Draai twee om en kyk of hulle dieselfde is.', 'The cards are face down. Turn two over and see if they match.', 'pic:flower-playing-cards*2'),
    s('As hulle dieselfde is, bly hulle oop. As nie, onthou waar hulle was!', 'If they match they stay open. If not, remember where they were!', 'pic:flower-playing-cards*2'),
  ],
  shapes: [
    s('Hier is vorms. \'n Sirkel is rond, \'n vierkant het vier gelyke kante en \'n driehoek het drie.', 'Here are shapes. A circle is round, a square has four equal sides and a triangle has three.', 'pic:red-circle|pic:blue-square|pic:red-triangle-pointed-up'),
    s('Kyk mooi, en tik op die vorm wat ek vra.', 'Look closely, and tap the shape I ask for.', 'pic:red-circle|pic:blue-square|pic:red-triangle-pointed-up'),
  ],
  patterns: [
    s('\'n Patroon herhaal homself. Kyk: rooi, blou, rooi, blou. Wat kom volgende?', 'A pattern repeats itself. Look: red, blue, red, blue. What comes next?', 'pic:red-circle|pic:blue-circle|pic:red-circle|pic:blue-circle|big:?'),
    s('Rooi! Kies die regte een om die patroon klaar te maak.', 'Red! Choose the right one to finish the pattern.', 'pic:red-circle'),
    s('By sommige patrone draai \'n vorm rond, soos die wyser van \'n horlosie. Kyk na die pyl: eers wys dit op.', 'In some patterns a shape turns around, like the hand of a clock. Look at the arrow: first it points up.', 'fig:0'),
    s('Toe draai dit \'n kwartdraai, en dit wys na regs.', 'Then it turns a quarter turn, and it points right.', 'fig:0|fig:90'),
    s('Weer \'n kwartdraai, en dit wys af. Op, regs, af. Wat kom volgende?', 'Another quarter turn, and it points down. Up, right, down. What comes next?', 'fig:0|fig:90|fig:180|big:?'),
    s('Links! Dit draai elke keer dieselfde kant toe. Kies die pyl wat volgende kom.', 'Left! It turns the same way every time. Choose the arrow that comes next.', 'fig:0|fig:90|fig:180|fig:270'),
  ],
  maze: [
    s('Help die diertjie om by die ster uit te kom. Sleep jou vinger deur die paadjie.', 'Help the little animal get to the star. Drag your finger along the path.', 'pic:mouse|pic:right-arrow|pic:glowing-star'),
    s('As jy teen \'n muur vasloop, probeer \'n ander pad.', 'If you run into a wall, try another way.', 'pic:compass'),
  ],
  logic: [
    s('Ek gee jou leidrade. Dink mooi na en kyk watter antwoord by almal pas.', 'I give you clues. Think carefully and see which answer fits all of them.', 'pic:brain'),
    s('Gooi eers die antwoorde weg wat nie kan nie. Wat oorbly, is reg.', 'First throw out the answers that cannot be. What is left is right.', 'pic:thinking-face'),
  ],
  robot: [
    s('Die robot doen presies wat jy sê. Gee hom opdragte om by die doel uit te kom.', 'The robot does exactly what you say. Give it commands to reach the goal.', 'pic:robot|pic:right-arrow|pic:chequered-flag'),
    s('Tik die pyltjies in die regte volgorde, en druk dan die gaan-knoppie.', 'Tap the arrows in the right order, then press the go button.', 'pic:right-arrow'),
  ],
  listen: [
    s('Ek sê \'n Engelse woord. Luister mooi.', 'I say an English word. Listen carefully.', 'pic:headphone'),
    s('Kies die prentjie wat by die woord pas. Jy kan my weer laat sê.', 'Choose the picture that fits the word. You can ask me to say it again.', 'pic:dog|pic:cat'),
  ],
  name: [
    s('Hier is \'n prentjie. Wat noem ons dit in Engels?', 'Here is a picture. What do we call it in English?', 'pic:dog'),
    s('Kies die regte Engelse woord. Dog beteken hond.', 'Choose the right English word. Dog means hond.', 'big:dog'),
  ],
  vocab: [
    s('Ek wys jou \'n Engelse woord. Wat beteken dit?', 'I show you an English word. What does it mean?', 'big:apple'),
    s('Kies die prentjie of die woord wat dieselfde beteken.', 'Choose the picture or the word that means the same.', 'pic:red-apple'),
  ],
  spell: [
    s('Luister na die woord en bou dit met letters. Kyk mooi hoe elke klank lyk.', 'Listen to the word and build it with letters. Look carefully at how each sound is written.', 'big:c a t'),
    s('Tik die letters in die regte volgorde.', 'Tap the letters in the right order.', 'big:c  a  t'),
  ],
  sentence: [
    s('Hier is woorde van \'n sin deurmekaar. Sit hulle in die regte volgorde.', 'Here are the words of a sentence, mixed up. Put them in the right order.', 'big:the  dog  runs'),
    s('Die sin moet sin maak. Begin met die woord met die hoofletter.', 'The sentence must make sense. Start with the word with the capital letter.', 'big:The dog runs.'),
  ],
  gap: [
    s('In die sin ontbreek een woord. Dink watter woord daar pas.', 'One word is missing in the sentence. Think which word fits.', 'big:The cat ___ milk.'),
    s('Kies die woord wat die sin klaar maak.', 'Choose the word that completes the sentence.', 'big:drinks'),
  ],
  bible: [
    s('Hier is stories uit die Bybel, in die volgorde van die Bybel. Begin by die eerste een.', 'Here are stories from the Bible, in the order of the Bible. Start with the first one.', 'pic:open-book|pic:dove|pic:rainbow'),
    s('Ek vertel die storie met prentjies wat verander. Luister mooi.', 'I tell the story with pictures that change. Listen well.', 'pic:speaking-head|pic:framed-picture'),
    s('Daarna vra ek vrae. Jy kry net een kans, en as jy verkeerd is, vertel ek jou die regte antwoord.', 'Then I ask questions. You get only one try, and if you are wrong I tell you the right answer.', 'pic:red-question-mark|pic:check-mark-button'),
    s('Met genoeg sterre gaan die volgende storie oop. Daar is \'n sticker by elke tiende storie!', 'With enough stars the next story opens. There is a sticker at every tenth story!', 'pic:glowing-star|pic:wrapped-gift'),
  ],
  hear: [
    s('Kies \'n storie, en ek lees dit vir jou. Luister mooi.', 'Choose a story, and I read it to you. Listen well.', 'pic:speaking-head'),
    s('Daarna vra ek \'n paar vrae oor die storie.', 'Afterwards I ask a few questions about the story.', 'pic:open-book'),
  ],
  read: [
    s('Kies \'n storie en lees dit self. Tik op \'n woord as jy dit wil hoor.', 'Choose a story and read it yourself. Tap a word if you want to hear it.', 'pic:open-book'),
    s('Daarna vra ek \'n paar vrae oor wat jy gelees het.', 'Afterwards I ask a few questions about what you read.', 'pic:books'),
  ],
  tug: [
    s('Twee kinders speel saam. Tik so vinnig jy kan om die tou na jou kant toe te trek.', 'Two children play together. Tap as fast as you can to pull the rope to your side.', 'pic:knot'),
    s('Wie die tou eerste oor die lyn trek, wen!', 'Whoever pulls the rope over the line first wins!', 'pic:chequered-flag'),
  ],
  eyes: [
    s('Twee kinders speel saam. Kyk mooi na die prentjies en tik eerste op die een wat ek noem.', 'Two children play together. Look closely at the pictures and be first to tap the one I name.', 'pic:eyes'),
    s('Wie eerste tik, kry die punt.', 'Whoever taps first gets the point.', 'pic:star'),
  ],
  pairs2: [
    s('Twee kinders speel om die beurt. Draai twee kaartjies om en soek pare.', 'Two children take turns. Turn two cards over and look for pairs.', 'pic:joker*2'),
    s('Wie \'n paar kry, mag weer. Wie die meeste pare het, wen!', 'Whoever finds a pair goes again. Whoever has the most pairs wins!', 'pic:star'),
  ],
  four: [
    s('Twee kinders speel om die beurt. Laat \'n skyfie val in \'n kolom.', 'Two children take turns. Drop a counter into a column.', 'pic:red-circle|pic:yellow-circle'),
    s('Wie eerste vier in \'n ry het, wen. Dit kan op, oor of skuins wees!', 'Whoever gets four in a row first wins. It can go up, across or diagonally!', 'pic:red-circle*4'),
  ],
  science: [
    s('Hier leer ons van wetenskap. Ek vra \'n vraag en jy tik op die regte antwoord.', 'Here we learn about science. I ask a question and you tap the right answer.', 'pic:test-tube|pic:microscope'),
    s('As jy nie seker is nie, dink mooi. Jy kan altyd weer probeer!', 'If you are not sure, think carefully. You can always try again!', 'pic:light-bulb'),
  ],
  life: [
    s('Hier leer ons hoe om gesond en veilig te leef. Ek vra \'n vraag en jy tik op die regte antwoord.', 'Here we learn how to live healthy and safe. I ask a question and you tap the right answer.', 'pic:soap|pic:house'),
    s('Dink aan wat jy elke dag doen, soos jou hande was.', 'Think about what you do every day, like washing your hands.', 'pic:soap'),
  ],
  earth: [
    s('Ons leer van ons aarde: berge, weer en water. Ek vra en jy tik op die regte antwoord.', 'We learn about our earth: mountains, weather and water. I ask and you tap the right answer.', 'pic:globe-showing-europe-africa|pic:mountain'),
    s('Kyk mooi na die prentjie as daar een is.', 'Look closely at the picture if there is one.', 'pic:sun-behind-rain-cloud'),
  ],
  animals: [
    s('Ons leer van diere. Ek vra \'n vraag en jy tik op die regte antwoord.', 'We learn about animals. I ask a question and you tap the right answer.', 'pic:lion|pic:elephant|pic:giraffe'),
    s('Dink aan waar die dier woon en wat hy eet.', 'Think about where the animal lives and what it eats.', 'pic:paw-prints'),
  ],
  art: [
    s('Hier leer ons van kuns en kleure. Ek vra en jy tik op die regte antwoord.', 'Here we learn about art and colours. I ask and you tap the right answer.', 'pic:artist-palette|pic:paintbrush'),
    s('Kyk mooi na die kleure en die vorms.', 'Look closely at the colours and the shapes.', 'pic:framed-picture'),
  ],
  music: [
    s('Hier leer ons van musiek en instrumente. Ek vra en jy tik op die regte antwoord.', 'Here we learn about music and instruments. I ask and you tap the right answer.', 'pic:musical-notes|pic:guitar|pic:drum'),
    s('Luister mooi as ek \'n klank speel.', 'Listen carefully when I play a sound.', 'pic:headphone'),
  ],
  culture: [
    s('Ons leer van mense se gebruike en feeste. Ek vra en jy tik op die regte antwoord.', 'We learn about the customs and festivals of people. I ask and you tap the right answer.', 'pic:handshake|pic:busts-in-silhouette'),
    s('Elke mens en elke gebruik is spesiaal.', 'Every person and every custom is special.', 'pic:beating-heart'),
  ],
  history: [
    s('Ons leer van lank gelede. Ek vra \'n vraag en jy tik op die regte antwoord.', 'We learn about long ago. I ask a question and you tap the right answer.', 'pic:scroll|pic:castle'),
    s('Dink aan wat jy al oor die verlede gehoor het.', 'Think about what you have heard about the past.', 'pic:hourglass-not-done'),
  ],
  sa: [
    s('Ons leer van ons land, Suid-Afrika. Ek vra en jy tik op die regte antwoord.', 'We learn about our country, South Africa. I ask and you tap the right answer.', 'pic:world-map|pic:rhinoceros'),
    s('Dink aan die plekke, diere en mense van ons land.', 'Think about the places, animals and people of our country.', 'pic:mountain'),
  ],
  maps: [
    s('Hier leer ons om kaarte te lees. Ek vra en jy tik op die regte antwoord.', 'Here we learn to read maps. I ask and you tap the right answer.', 'pic:world-map|pic:compass'),
    s('Kyk mooi na die kaart en die rigtings.', 'Look closely at the map and the directions.', 'pic:compass'),
  ],
  zulu: [
    s('Hier leer ons \'n paar woorde in isiZulu. Ek vra en jy tik op die regte antwoord.', 'Here we learn a few words in isiZulu. I ask and you tap the right answer.', 'pic:handshake|pic:speech-balloon'),
    s('Luister mooi na hoe die woord klink.', 'Listen carefully to how the word sounds.', 'pic:ear'),
  ],
  language: [
    s('Hier speel ons met woorde en taal. Ek vra en jy tik op die regte antwoord.', 'Here we play with words and language. I ask and you tap the right answer.', 'pic:books|pic:speech-balloon'),
    s('Lees die vraag stadig en dink eers.', 'Read the question slowly and think first.', 'pic:eyes'),
  ],
  words: [
    s('Hier leer ons nuwe woorde. Ek vra en jy tik op die regte antwoord.', 'Here we learn new words. I ask and you tap the right answer.', 'pic:open-book|pic:memo'),
    s('Wat beteken die woord? Kies die antwoord wat die beste pas.', 'What does the word mean? Choose the answer that fits best.', 'pic:thinking-face'),
  ],
  measure: [
    s('Hier leer ons meet: lengte, gewig en tyd. Ek vra en jy tik op die regte antwoord.', 'Here we learn to measure: length, weight and time. I ask and you tap the right answer.', 'pic:straight-ruler|pic:balance-scale'),
    s('Dink aan die regte eenheid, soos meter of kilogram.', 'Think of the right unit, like metre or kilogram.', 'pic:straight-ruler'),
  ],
  shapes3d: [
    s('Hier leer ons van vorms wat jy kan vashou, soos \'n dobbelsteen en \'n bal. Ek vra en jy tik op die regte antwoord.', 'Here we learn about shapes you can hold, like a dice and a ball. I ask and you tap the right answer.', 'pic:game-die|pic:soccer-ball'),
    s('Tel die kante en hoeke as jy nie seker is nie.', 'Count the sides and corners if you are not sure.', 'pic:brick'),
  ],
  drill: [
    s('Hier oefen jy sommetjies so vinnig jy kan. Kies eers wat jy wil oefen.', 'Here you practise sums as fast as you can. First choose what you want to practise.', 'pic:stopwatch|big:6 x 7'),
    s('Tik die antwoord. Hoe meer jy oefen, hoe vinniger word jy!', 'Tap the answer. The more you practise, the faster you get!', 'big:6 x 7 = 42'),
  ],
  graphs: [
    s('Hier is \'n grafiek. Die hoë stawe beteken meer en die lae stawe minder.', 'Here is a graph. The tall bars mean more and the short bars mean less.', 'pic:bar-chart'),
    s('Kyk mooi na die grafiek en tik op die regte antwoord.', 'Look closely at the graph and tap the right answer.', 'pic:magnifying-glass-tilted-left'),
  ],
  wordsum: [
    s('Hier is \'n storie met getalle. Lees dit en vind die som in die woorde.', 'Here is a story with numbers. Read it and find the sum in the words.', 'pic:memo|big:3 + 4'),
    s('Los die som op en kies die antwoord.', 'Work out the sum and choose the answer.', 'big:3 + 4 = 7'),
  ],
  measureit: [
    s('Meet die ding met die liniaal. Kyk waar dit begin en waar dit eindig.', 'Measure the thing with the ruler. Look where it starts and where it ends.', 'pic:straight-ruler|pic:pencil'),
    s('Lees die getal by die einde, en kies die antwoord.', 'Read the number at the end, and choose the answer.', 'big:0  1  2  3'),
  ],
  seqmem: [
    s('Kyk mooi hoe die kleure een vir een flits. Onthou die volgorde.', 'Watch closely as the colours flash one by one. Remember the order.', 'pic:red-circle|pic:blue-circle|pic:green-circle'),
    s('Tik nou op dieselfde kleure in dieselfde volgorde.', 'Now tap the same colours in the same order.', 'pic:red-circle|arrow|pic:blue-circle'),
  ],
  mirror: [
    s('Daar is \'n spieël in die middel. Kyk wat aan die een kant is.', 'There is a mirror in the middle. Look at what is on one side.', 'pic:mirror'),
    s('Maak die ander kant presies dieselfde, net omgekeer.', 'Make the other side exactly the same, just flipped.', 'pic:left-right-arrow'),
  ],
  sudoku: [
    s('Maak elke ry en elke kolom vol prentjies of syfers. Niks mag twee keer in dieselfde ry wees nie.', 'Fill every row and column with pictures or numbers. Nothing may be twice in the same row.', 'big:1 2|big:2 1'),
    s('Tik op \'n leë blokkie en kies wat daar pas.', 'Tap an empty square and choose what fits there.', 'big:1 ?|big:2 1'),
  ],
  magic: [
    s('Dit is \'n towervierkant. Al die rye moet dieselfde totaal gee.', 'This is a magic square. All the rows must add up to the same total.', 'big:2 7 6|big:9 5 1|big:4 3 8'),
    s('Vul die ontbrekende getalle in. Elke ry gee vyftien!', 'Fill in the missing numbers. Every row makes fifteen!', 'big:2 + 7 + 6 = 15'),
  ],
  timeline: [
    s('Hier is dinge wat in die verlede gebeur het. Sit hulle in die regte volgorde, van eerste tot laaste.', 'Here are things that happened in the past. Put them in the right order, from first to last.', 'pic:scroll|arrow|pic:hourglass-not-done'),
    s('Dink watter een eerste gebeur het.', 'Think about which one happened first.', 'pic:calendar'),
  ],
  deduce: [
    s('Ek gee jou leidrade. Elke leidraad sluit iets uit.', 'I give you clues. Every clue rules something out.', 'pic:detective|pic:magnifying-glass-tilted-left'),
    s('Gooi weg wat nie kan nie. Wat oorbly, is die antwoord!', 'Throw out what cannot be. What is left is the answer!', 'pic:check-mark-button'),
  ],
  chess: [
    s('Skaak is \'n speletjie vir twee. Elke stuk beweeg op sy eie manier.', 'Chess is a game for two. Every piece moves in its own way.', 'pic:chess-pawn|pic:crown'),
    s('Tik op \'n stuk en dan op waar dit moet gaan. Die doel is om die koning te vang.', 'Tap a piece and then where it must go. The goal is to trap the king.', 'pic:chess-pawn|arrow|pic:crown'),
  ],
  readaloud: [
    s('Kies \'n storie en lees dit hardop. Ek luister na jou.', 'Choose a story and read it out loud. I listen to you.', 'pic:studio-microphone|pic:open-book'),
    s('Lees stadig en duidelik. Ek wys die woorde wat reg is.', 'Read slowly and clearly. I show you the words that are right.', 'pic:ear'),
  ],
};

/** Lines of the buttons are in i18n (SAY). Every spoken lesson line, for the voice clips. */
export function lessonClips(lang: Lang): string[] {
  const out: string[] = [];
  for (const steps of Object.values(LESSONS)) for (const st of steps) out.push(st[lang]);
  return out;
}
