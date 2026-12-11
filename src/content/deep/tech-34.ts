// Course "tech" (Technology), coverage units 34-: computing beyond the CAPS (data representation, robots and sensors, tracing code).
import { B } from './kit';
import type { Ask, Both, Unit } from './kit';

type P = [string, string];
const W = (x: P): Both => B(x[0], x[1]);
/** A compact question: hardness, question, right answer, three wrong answers, why, optional picture. */
const A = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: W(q), a: W(a), wrong: [W(w[0]), W(w[1]), W(w[2])], why: W(why), hard, ...(pic ? { pic } : {}),
});
const S = 'stroke="#333" stroke-width="2"';

// ---------- diagram: a pixel heart (8 x 8) ----------
const heart = ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000', '00000000'];
let pixelSvg = `<rect width="400" height="300" fill="#fafafa"/>`;
heart.forEach((row, r) => row.split('').forEach((c, i) => { pixelSvg += `<rect x="${40 + i * 28}" y="${30 + r * 28}" width="28" height="28" fill="${c === '1' ? '#d32f2f' : '#fff'}" stroke="#90a4ae" stroke-width="1.5"/>`; }));
pixelSvg += `<rect x="40" y="30" width="224" height="28" fill="none" stroke="#1565c0" stroke-width="4"/>`;
'01100110'.split('').forEach((c, i) => { pixelSvg += `<rect x="${288 + i * 13}" y="36" width="12" height="16" fill="${c === '1' ? '#d32f2f' : '#fff'}" stroke="#555" stroke-width="1"/><path d="M${294 + i * 13} 60 v${c === '1' ? 18 : 8}" stroke="#555" stroke-width="2"/>`; });
pixelSvg += `<path d="M264 44 H284" stroke="#1565c0" stroke-width="3"/>`;

const unitData: Unit = {
  id: 'tech-data-representation',
  title: B('Alles is getalle: bisse, greepe en pixels', 'Everything is numbers: bits, bytes and pixels'),
  blurb: B('Hoe stoor ’n rekenaar letters, foto’s en musiek met net nulle en ene?', 'How does a computer store letters, photos and music with only zeros and ones?'),
  pic: 'floppy-disk',
  ages: ['9-11'],
  pages: [
    {
      title: B('Bisse, greepe en letters', 'Bits, bytes and letters'),
      pic: 'input-numbers',
      text: B(
        'Alles in ’n rekenaar word as nulle en ene gestoor. Een nul of een is ’n bis (bit). Agt bisse is ’n greep (byte), wat 256 verskillende waardes (0 tot 255) kan hou.\n\nLetters word ook getalle. In die ASCII-kode is A = 65, B = 66, C = 67 en a = 97. Die woord “CAT” word 67, 65, 84. Unicode brei dit uit met letters soos ê, ë en tekens van baie tale, insluitend Zoeloe en Afrikaans.',
        'Everything in a computer is stored as zeros and ones. One zero or one is a bit. Eight bits make a byte, which can hold 256 different values (0 to 255).\n\nLetters become numbers too. In the ASCII code A = 65, B = 66, C = 67 and a = 97. The word “CAT” becomes 67, 65, 84. Unicode extends this with letters such as ê and ë and symbols from many languages, including Zulu and Afrikaans.'),
    },
    {
      title: B('Prente van pixels', 'Pictures made of pixels'),
      pic: 'framed-picture',
      text: B(
        'Kyk na die hartjie. ’n Prent is ’n rooster van klein vierkantjies, pixels. By ’n swart-en-wit prent is elke pixel een bis: 1 is gekleur, 0 is wit. Die ry bo-aan, 01100110, is een greep. Agt rye is agt grepe.\n\nBy kleurprente het elke pixel drie getalle van 0 tot 255: rooi, groen en blou (RGB). Meng hulle en jy kry enige kleur. Resolusie is die getal pixels: meer pixels gee ’n skerper prent, maar ’n groter lêer.',
        'Look at the little heart. A picture is a grid of tiny squares, pixels. In a black-and-white picture each pixel is one bit: 1 is coloured, 0 is white. The top row, 01100110, is one byte. Eight rows are eight bytes.\n\nIn colour pictures each pixel has three numbers from 0 to 255: red, green and blue (RGB). Mix them and you get any colour. Resolution is the number of pixels: more pixels give a sharper picture, but a bigger file.'),
      diagram: {
        svg: pixelSvg,
        parts: [
          { id: 'pixel', x: 124, y: 72, name: B('Pixel', 'Pixel'), info: B('Een klein vierkantjie; hier ’n 1 (rooi) of ’n 0 (wit).', 'One tiny square; here a 1 (red) or a 0 (white).') },
          { id: 'row', x: 152, y: 44, name: B('Een ry = een greep', 'One row = one byte'), info: B('Agt pixels van ’n ry vorm agt bisse: 01100110.', 'The eight pixels of a row form eight bits: 01100110.') },
          { id: 'grid', x: 152, y: 170, name: B('Die rooster', 'The grid'), info: B('8 × 8 = 64 pixels, dus 64 bisse of 8 grepe.', '8 × 8 = 64 pixels, so 64 bits or 8 bytes.') },
          { id: 'bits', x: 340, y: 44, name: B('Die bisse van die ry', 'The bits of the row'), info: B('Rooi blokkie is 1, wit blokkie is 0.', 'A red block is 1, a white block is 0.') },
          { id: 'white', x: 54, y: 240, name: B('Wit pixel (0)', 'White pixel (0)'), info: B('’n 0 beteken geen kleur: die pixel bly wit.', 'A 0 means no colour: the pixel stays white.') },
        ],
      },
    },
    {
      title: B('Klank en film', 'Sound and film'),
      pic: 'musical-note',
      text: B(
        'Klank is ’n golf. ’n Rekenaar meet die golf baie keer per sekonde en stoor elke meting as ’n getal. ’n CD doen dit 44 100 keer per sekonde. Speel jy die getalle terug, kry jy weer klank.\n\n’n Film is baie foto’s kort ná mekaar, ongeveer 25 tot 30 per sekonde, saam met klank. Vir tien sekondes film is dit dus 250 tot 300 prente. Dis ’n groot hoeveelheid data.',
        'Sound is a wave. A computer measures the wave many times a second and stores each measurement as a number. A CD does it 44 100 times a second. Play the numbers back and you get sound again.\n\nA film is many pictures one after the other, about 25 to 30 a second, together with sound. For ten seconds of film that is 250 to 300 pictures. It is a large amount of data.'),
    },
    {
      title: B('Grootte en samepersing', 'Size and compression'),
      pic: 'straight-ruler',
      text: B(
        'Lêers word in grepe gemeet: 1 kB (kilogreep) is omtrent 1 000 grepe, 1 MB omtrent 1 000 kB en 1 GB omtrent 1 000 MB. ’n Bladsy teks is omtrent 2 kB, ’n foto sowat 3 MB, ’n lied sowat 4 MB en ’n film ’n paar GB.\n\nSamepersing (compression) maak lêers kleiner: dit verwyder herhaling of details wat jy skaars sal merk. ZIP, JPEG en MP3 doen dit. Dit spaar spasie en data. In Suid-Afrika wat data per GB gekoop word, kos dit regtig geld.',
        'Files are measured in bytes: 1 kB (kilobyte) is about 1 000 bytes, 1 MB about 1 000 kB and 1 GB about 1 000 MB. A page of text is about 2 kB, a photo about 3 MB, a song about 4 MB and a film a few GB.\n\nCompression makes files smaller: it removes repetition or details you will hardly notice. ZIP, JPEG and MP3 do this. It saves space and data. In South Africa, where data is bought per GB, it really costs money.'),
    },
  ],
  asks: [
    A(1, ['Watter twee syfers gebruik ’n rekenaar om alles te stoor?', 'Which two digits does a computer use to store everything?'], ['0 en 1', '0 and 1'], [['1 en 2', '1 and 2'], ['0 en 9', '0 and 9'], ['A en B', 'A and B']], ['Binêr het net twee syfers.', 'Binary has only two digits.']),
    A(1, ['Hoeveel bisse is ’n greep?', 'How many bits are in a byte?'], ['8', '8'], [['2', '2'], ['16', '16'], ['64', '64']], ['Agt bisse maak een greep.', 'Eight bits make one byte.']),
    A(1, ['Wat is ’n pixel?', 'What is a pixel?'], ['Een klein vierkantjie van ’n prent', 'One tiny square of a picture'], [['’n Soort rekenaarvirus wat prente steel', 'A kind of computer virus that steals pictures'], ['’n Stuk draad in die skerm self', 'A piece of wire inside the screen itself'], ['’n Letter in die alfabet van rekenaars', 'A letter in the alphabet of computers']], ['Prente bestaan uit pixels.', 'Pictures are made of pixels.']),
    A(1, ['Hoe stoor ’n rekenaar ’n letter?', 'How does a computer store a letter?'], ['As ’n getal (kode)', 'As a number (code)'], [['As ’n klein prentjie sonder getalle', 'As a tiny picture with no numbers'], ['As ’n geluid wat jy kan hoor', 'As a sound that you can hear'], ['Dit onthou nie letters nie', 'It does not remember letters']], ['Elke letter het ’n kode, soos A = 65.', 'Each letter has a code, such as A = 65.']),

    A(2, ['In ASCII is A = 65. Wat is B?', 'In ASCII A = 65. What is B?'], ['66', '66'], [['64', '64'], ['67', '67'], ['75', '75']], ['B kom ná A, dus 65 + 1.', 'B comes after A, so 65 + 1.']),
    A(2, ['In die hartjie, wat beteken ’n 0?', 'In the little heart, what does a 0 mean?'], ['’n Wit pixel', 'A white pixel'], [['’n Rooi pixel', 'A red pixel'], ['’n Pixel wat stukkend is', 'A pixel that is broken'], ['’n Pixel wat verdwyn en nie bestaan nie', 'A pixel that vanishes and does not exist']], ['1 is gekleur; 0 is wit.', '1 is coloured; 0 is white.']),
    A(2, ['Watter prent het meer pixels: 100 × 100 of 10 × 10?', 'Which picture has more pixels: 100 × 100 or 10 × 10?'], ['100 × 100', '100 × 100'], [['10 × 10', '10 × 10'], ['Albei ewe veel', 'Both the same'], ['Dit hang van die kleur af', 'It depends on the colour']], ['10 000 teenoor 100.', '10 000 versus 100.']),
    A(2, ['Watter drie kleure meng ’n skerm in RGB?', 'Which three colours does a screen mix in RGB?'], ['Rooi, groen en blou', 'Red, green and blue'], [['Geel, pienk en swart', 'Yellow, pink and black'], ['Rooi, wit en grys', 'Red, white and grey'], ['Blou, oranje en bruin', 'Blue, orange and brown']], ['RGB = Red, Green, Blue.', 'RGB = Red, Green, Blue.']),
    A(2, ['Watter eenheid is die grootste?', 'Which unit is the largest?'], ['Gigagreep (GB)', 'Gigabyte (GB)'], [['Kilogreep (kB)', 'Kilobyte (kB)'], ['Megagreep (MB)', 'Megabyte (MB)'], ['Greep (byte)', 'Byte']], ['GB = ongeveer 1 000 MB.', 'GB = about 1 000 MB.']),
    A(2, ['Wat doen samepersing met ’n lêer?', 'What does compression do to a file?'], ['Maak dit kleiner', 'Makes it smaller'], [['Maak dit baie groter en stadiger', 'Makes it much bigger and slower'], ['Verander dit in ’n ander taal', 'Changes it into another language'], ['Verwyder dit van die rekenaar', 'Removes it from the computer']], ['Dit spaar spasie en data.', 'It saves space and data.']),

    A(3, ['’n 8 × 8 swart-en-wit prent het 1 bis per pixel. Hoeveel bisse is dit?', 'An 8 × 8 black-and-white picture has 1 bit per pixel. How many bits is that?'], ['64', '64'], [['16', '16'], ['8', '8'], ['88', '88']], ['8 × 8 = 64.', '8 × 8 = 64.']),
    A(3, ['Hoeveel grepe is 64 bisse?', 'How many bytes are 64 bits?'], ['8', '8'], [['64', '64'], ['6', '6'], ['512', '512']], ['64 ÷ 8 = 8.', '64 ÷ 8 = 8.']),
    A(3, ['C = 67, A = 65, B = 66. Wat is die kode van “CAB”?', 'C = 67, A = 65, B = 66. What is the code for “CAB”?'], ['67, 65, 66', '67, 65, 66'], [['65, 66, 67', '65, 66, 67'], ['66, 65, 67', '66, 65, 67'], ['67, 66, 65', '67, 66, 65']], ['Een getal per letter, in dieselfde volgorde.', 'One number per letter, in the same order.']),
    A(3, ['Hoekom gebruik ’n foto met meer pixels meer spasie?', 'Why does a photo with more pixels use more space?'], ['Elke pixel moet gestoor word', 'Every pixel has to be stored'], [['Pixels weeg meer as papier', 'Pixels weigh more than paper'], ['Die kamera maak die lêer groter om te wys dit is duur', 'The camera makes the file bigger to show it is expensive'], ['Meer pixels beteken minder kleure', 'More pixels mean fewer colours']], ['Meer pixels = meer data.', 'More pixels = more data.']),
    A(3, ['’n Kleurpixel gebruik 3 grepe (R, G en B). Hoeveel grepe vir 10 pixels?', 'A colour pixel uses 3 bytes (R, G and B). How many bytes for 10 pixels?'], ['30', '30'], [['13', '13'], ['3', '3'], ['300', '300']], ['10 × 3 = 30.', '10 × 3 = 30.']),
    A(3, ['Hoekom kan ’n MP3 kleiner wees as dieselfde klank sonder samepersing?', 'Why can an MP3 be smaller than the same sound without compression?'], ['Dit laat klanke weg wat ons skaars hoor', 'It leaves out sounds we hardly hear'], [['Dit speel die lied baie stadiger as gewoonlik', 'It plays the song much more slowly than usual'], ['Dit verander die lied in ’n stilstaande prent', 'It turns the song into a still picture'], ['Dit hou net die woorde van die lied oor', 'It keeps only the words of the song']], ['Samepersing verwyder minder belangrike detail.', 'Compression removes less important detail.']),

    A(4, ['’n Greep het 8 bisse. Hoeveel verskillende waardes kan dit hou?', 'A byte has 8 bits. How many different values can it hold?'], ['256', '256'], [['8', '8'], ['64', '64'], ['255', '255']], ['2 × 2 × … agt keer = 256 (0 tot 255).', '2 × 2 × … eight times = 256 (0 to 255).']),
    A(4, ['’n Prent is 1 000 × 1 000 pixels. Hoeveel pixels?', 'A picture is 1 000 × 1 000 pixels. How many pixels?'], ['1 000 000', '1 000 000'], [['2 000', '2 000'], ['100 000', '100 000'], ['10 000 000', '10 000 000']], ['1 000 × 1 000 = ’n miljoen.', '1 000 × 1 000 = a million.']),
    A(4, ['’n Data-bondel is 1 GB (1 000 MB). ’n Lied is 4 MB. Hoeveel liedjies pas daarin?', 'A data bundle is 1 GB (1 000 MB). A song is 4 MB. How many songs fit in it?'], ['250', '250'], [['25', '25'], ['400', '400'], ['2 500', '2 500']], ['1 000 ÷ 4 = 250.', '1 000 ÷ 4 = 250.']),
    A(4, ['Die ry 01100110: watter pixels is gekleur (tel van links, begin by 1)?', 'The row 01100110: which pixels are coloured (count from the left starting at 1)?'], ['Die 2de, 3de, 6de en 7de', 'The 2nd, 3rd, 6th and 7th'], [['Die 1ste, 4de, 5de en 8ste', 'The 1st, 4th, 5th and 8th'], ['Die 1ste tot 4de', 'The 1st to the 4th'], ['Net die 2de en die 6de', 'Only the 2nd and the 6th']], ['Waar daar ’n 1 is.', 'Where there is a 1.']),
    A(4, ['Binêr 101 is 5 (4 + 1). Wat is binêr 111?', 'Binary 101 is 5 (4 + 1). What is binary 111?'], ['7', '7'], [['3', '3'], ['6', '6'], ['8', '8']], ['4 + 2 + 1 = 7.', '4 + 2 + 1 = 7.']),

    A(5, ['Hoe groot is 2 MB in kB?', 'How big is 2 MB in kB?'], ['2 000 kB', '2 000 kB'], [['20 000 kB', '20 000 kB'], ['200 kB', '200 kB'], ['2 000 000 kB', '2 000 000 kB']], ['1 MB = ongeveer 1 000 kB.', '1 MB = about 1 000 kB.']),
    A(5, ['Hoekom gee 24 bisse per pixel baie meer kleure as 1 bis?', 'Why do 24 bits per pixel give far more colours than 1 bit?'], ['Elke bis verdubbel die keuses: 24 bisse gee meer as 16 miljoen', 'Each bit doubles the choices: 24 bits give over 16 million'], [['24 bisse is net 24 keer meer, so daar is net 24 kleure beskikbaar', '24 bits are only 24 times more, so only 24 colours are available'], ['Bisse het niks met kleur of met pixels te doen nie', 'Bits have nothing to do with colour or with pixels'], ['Pixels het altyd net 2 kleure, wat ook al gebeur', 'Pixels always have only 2 colours, whatever else happens']], ['2 × 2 × … 24 keer.', '2 × 2 × … 24 times.']),
    A(5, ['’n Film het 30 prente per sekonde en elke prent is 2 MB (nie saamgepers nie). Hoeveel MB vir 10 sekondes?', 'A film has 30 pictures a second and each picture is 2 MB (not compressed). How many MB for 10 seconds?'], ['600 MB', '600 MB'], [['60 MB', '60 MB'], ['300 MB', '300 MB'], ['6 000 MB', '6 000 MB']], ['30 × 10 = 300 prente × 2 = 600 MB. Daarom word films saamgepers.', '30 × 10 = 300 pictures × 2 = 600 MB. That is why films are compressed.']),
  ],
};

// ---------- diagram: a line-following robot ----------
const robotSvg =
  `<rect width="400" height="300" fill="#eceff1"/>` +
  `<path d="M70 300 C100 230 150 190 176 116 S230 40 250 0" fill="none" stroke="#212121" stroke-width="26" stroke-linecap="round"/>` +
  `<rect x="158" y="120" width="84" height="100" rx="12" fill="#ffcc80" ${S}/>` +
  `<rect x="144" y="130" width="14" height="36" rx="3" fill="#455a64" ${S}/><rect x="242" y="130" width="14" height="36" rx="3" fill="#455a64" ${S}/><rect x="144" y="180" width="14" height="36" rx="3" fill="#455a64" ${S}/><rect x="242" y="180" width="14" height="36" rx="3" fill="#455a64" ${S}/>` +
  `<circle cx="176" cy="116" r="9" fill="#ef5350" ${S}/><circle cx="224" cy="116" r="9" fill="#ef5350" ${S}/>` +
  `<rect x="182" y="150" width="36" height="30" rx="4" fill="#66bb6a" ${S}/><path d="M188 158 h24 M188 166 h24 M188 174 h24" stroke="#1b5e20" stroke-width="2"/>`;

const unitRobots: Unit = {
  id: 'tech-robots-sensors',
  title: B('Robotte: sensors, beheerder en aktueerders', 'Robots: sensors, controller and actuators'),
  blurb: B('Voel, dink, doen. Hoe sien ’n robot, besluit dit en beweeg dit?', 'Sense, think, act. How does a robot see, decide and move?'),
  pic: 'robot',
  ages: ['9-11'],
  pages: [
    {
      title: B('Voel, dink, doen', 'Sense, think, act'),
      pic: 'robot',
      text: B(
        '’n Robot is ’n masjien wat deur ’n program beheer word en die wêreld kan waarneem. Dit doen drie dinge: voel (met sensors), dink (met ’n beheerder wat ’n program laat loop) en doen (met aktueerders soos motors).\n\nRobotte is orals. ’n Outomatiese hek, ’n robotstofsuier, ’n Mars-rover en die robotarms wat in motorfabrieke sweis en verf. In Suid-Afrika noem baie mense verkeerslighte ook “robotte”, want dit werk volgens ’n program.',
        'A robot is a machine controlled by a program that can sense the world. It does three things: sense (with sensors), think (with a controller that runs a program) and act (with actuators such as motors).\n\nRobots are everywhere. An automatic gate, a robot vacuum cleaner, a Mars rover and the robot arms that weld and paint in car factories. In South Africa many people also call traffic lights “robots”, because they work by a program.'),
    },
    {
      title: B('Sensors: die robot se sintuie', 'Sensors: the robot’s senses'),
      pic: 'eyes',
      text: B(
        'Sensors verander iets in die wêreld in ’n sein of getal. ’n Ligsensor meet hoe helder dit is. ’n Temperatuursensor meet hitte. ’n Aanraaksensor voel ’n stoot. ’n Afstandsensor (ultrasoon) stuur ’n klank en tel hoe lank die eggo neem om terug te kom, soos ’n vlermuis. ’n Grondvogsensor meet of die grond nat is. ’n Kamera sien prente.\n\nAs die eggo 0,01 s neem en klank teen 340 m/s reis, is die afstand heen-en-terug 3,4 m, dus die muur is 1,7 m weg.',
        'Sensors change something in the world into a signal or a number. A light sensor measures how bright it is. A temperature sensor measures heat. A touch sensor feels a push. A distance sensor (ultrasonic) sends a sound and times how long the echo takes to come back, like a bat. A soil moisture sensor measures whether the soil is wet. A camera sees pictures.\n\nIf the echo takes 0,01 s and sound travels at 340 m/s, the distance there and back is 3,4 m, so the wall is 1,7 m away.'),
    },
    {
      title: B('Beheerder, program en aktueerders', 'Controller, program and actuators'),
      pic: 'gear',
      text: B(
        'Die beheerder is die brein. Dit lees die sensors en volg reëls soos “as die linkersensor swart sien, draai links”. Aktueerders doen die werk: motors laat wiele draai, ’n pomp pomp water, ’n sirene maak ’n geluid en ligte flits.\n\nKyk na die lyn-volger. Twee ligsensors voor kyk na die swart lyn. Sien die linkersensor swart, dan is die lyn links: draai links. Sien die regtersensor swart: draai regs. Sien albei wit, het die robot die lyn verloor: hou stil of soek stadig.',
        'The controller is the brain. It reads the sensors and follows rules such as “if the left sensor sees black, turn left”. Actuators do the work: motors turn wheels, a pump pumps water, a siren makes a sound and lights flash.\n\nLook at the line follower. Two light sensors at the front look at the black line. If the left sensor sees black, the line is to the left: turn left. If the right sensor sees black: turn right. If both see white, the robot has lost the line: stop or search slowly.'),
      diagram: {
        svg: robotSvg,
        parts: [
          { id: 'left', x: 176, y: 116, name: B('Linkersensor', 'Left sensor'), info: B('Kyk af na die vloer: swart of wit?', 'Looks down at the floor: black or white?') },
          { id: 'right', x: 224, y: 116, name: B('Regtersensor', 'Right sensor'), info: B('Dieselfde, aan die ander kant.', 'The same, on the other side.') },
          { id: 'controller', x: 200, y: 165, name: B('Beheerder', 'Controller'), info: B('Lees die sensors en besluit volgens die program.', 'Reads the sensors and decides according to the program.') },
          { id: 'wheel', x: 151, y: 148, name: B('Wiel met motor', 'Wheel with motor'), info: B('Die aktueerder: draai vinniger of stadiger om te stuur.', 'The actuator: turns faster or slower to steer.') },
          { id: 'line', x: 238, y: 36, name: B('Swart lyn', 'Black line'), info: B('Die roete wat die robot moet volg.', 'The route that the robot must follow.') },
        ],
      },
    },
    {
      title: B('Terugvoer en outomatisering', 'Feedback and automation'),
      pic: 'thermometer',
      text: B(
        'By terugvoer lees die robot sy eie uitkoms en pas aan. ’n Termostaat meet die temperatuur en skakel die verwarmer aan of af om dit konstant te hou. ’n Slim spuitstelsel meet grondvog en pomp net as die grond droog is.\n\nOutomatisering doen vervelige, gevaarlike of presiese werk, maar dit verander werk, en mense moet steeds beheer hou: kontroleer die sensors, voeg ’n noodstop by en dink aan veiligheid en wie verantwoordelik is as iets skeefloop. Toets in baie toestande: sonlig of stof kan ’n sensor flous.',
        'In feedback the robot reads its own result and adjusts. A thermostat measures the temperature and switches the heater on or off to keep it steady. A smart irrigation system measures soil moisture and pumps only when the soil is dry.\n\nAutomation does boring, dangerous or precise work, but it changes jobs, and people must stay in control: check the sensors, add an emergency stop and think about safety and who is responsible if something goes wrong. Test in many conditions: sunlight or dust can fool a sensor.'),
    },
  ],
  asks: [
    A(1, ['Watter drie dinge doen ’n robot?', 'Which three things does a robot do?'], ['Voel, dink en doen', 'Sense, think and act'], [['Eet, slaap en groei', 'Eat, sleep and grow'], ['Sing, dans en teken', 'Sing, dance and draw'], ['Koop, verkoop en spaar', 'Buy, sell and save']], ['Sensors, beheerder, aktueerders.', 'Sensors, controller, actuators.']),
    A(1, ['Wat is ’n sensor?', 'What is a sensor?'], ['’n Toestel wat iets waarneem en ’n sein stuur', 'A device that detects and sends a signal'], [['’n Deel wat die robot laat beweeg en draai', 'A part that makes the robot move and turn'], ['’n Program wat in ’n boek vir mense geskryf is', 'A program that is written in a book for people'], ['’n Battery wat krag aan die robot se ligte gee', 'A battery that gives power to the robot’s lights']], ['Sensors is die robot se sintuie.', 'Sensors are the robot’s senses.']),
    A(1, ['Watter deel laat ’n robot se wiele draai?', 'Which part makes a robot’s wheels turn?'], ['’n Elektriese motor met ratte', 'An electric motor with gears'], [['’n Kamera met ’n lens', 'A camera with a lens'], ['’n Ligsensor aan die voorkant', 'A light sensor at the front'], ['’n Sleutelbord vir die program', 'A keyboard for the program']], ['Motors is aktueerders.', 'Motors are actuators.']),
    A(1, ['Wat noem baie Suid-Afrikaners verkeerslighte?', 'What do many South Africans call traffic lights?'], ['Robotte', 'Robots'], [['Telegrawe', 'Telegraphs'], ['Sensors', 'Sensors'], ['Skakelaars', 'Switches']], ['Dis ’n bekende Suid-Afrikaanse woord.', 'It is a well-known South African word.']),

    A(2, ['Watter sensor sal ’n outomatiese hek gebruik om ’n motor raak te sien?', 'Which sensor would an automatic gate use to notice a car?'], ['’n Afstand- of bewegingsensor', 'A distance or movement sensor'], [['’n Temperatuursensor vir die lug', 'A temperature sensor for the air'], ['’n Klanksensor vir musiek', 'A sound sensor for music'], ['’n Vogsensor vir die grond', 'A moisture sensor for the soil']], ['Die hek moet weet iets is in die pad.', 'The gate must know something is in the way.']),
    A(2, ['Wat meet ’n ligsensor?', 'What does a light sensor measure?'], ['Hoe helder dit is', 'How bright it is'], [['Hoe warm dit is', 'How hot it is'], ['Hoe hard ’n klank is', 'How loud a sound is'], ['Hoe nat die grond is', 'How wet the soil is']], ['Ligsensors sien helderheid.', 'Light sensors see brightness.']),
    A(2, ['Wat meet ’n termostaat?', 'What does a thermostat measure?'], ['Temperatuur van die lug', 'Air temperature'], [['Spoed van ’n motor', 'Speed of a motor'], ['Helderheid van ’n kamer', 'Brightness of a room'], ['Gewig van ’n voorwerp', 'Weight of an object']], ['’n Termostaat hou temperatuur reg.', 'A thermostat keeps temperature right.']),
    A(2, ['Wat is ’n aktueerder?', 'What is an actuator?'], ['’n Deel wat die werk doen, soos ’n motor', 'A part that does the work, like a motor'], [['’n Deel wat die wêreld om die robot waarneem', 'A part that senses the world around the robot'], ['’n Deel wat net data stoor en niks anders doen nie', 'A part that only stores data and does nothing else'], ['’n Deel wat die program vir die robot skryf', 'A part that writes the program for the robot']], ['Aktueerders handel op die besluit.', 'Actuators act on the decision.']),
    A(2, ['Wat doen die beheerder?', 'What does the controller do?'], ['Dit lees sensors en volg die program', 'It reads sensors and follows the program'], [['Dit maak net die robot se kleur mooi en blink', 'It only makes the robot’s colour pretty and shiny'], ['Dit gee die robot sy wiele en sy raam', 'It gives the robot its wheels and its frame'], ['Dit werk net as iemand dit met die hand stoot', 'It works only when somebody pushes it by hand']], ['Dit is die brein.', 'It is the brain.']),
    A(2, ['Hoekom gebruik fabrieke robotte om te sweis?', 'Why do factories use robots to weld?'], ['Dit is gevaarlik, herhalend en moet presies wees', 'It is dangerous, repetitive and must be precise'], [['Mense kan nie sweis nie', 'People cannot weld'], ['Robotte word nooit moeg of breek nie, en dis die enigste rede', 'Robots never get tired or break, and that is the only reason'], ['Dit is die goedkoopste, ongeag die gehalte', 'It is the cheapest, whatever the quality']], ['Robotte is goed vir gevaarlike, presiese werk.', 'Robots are good for dangerous, precise work.']),

    A(3, ['By die lyn-volger sien die linkersensor swart en die regter wit. Wat moet die robot doen?', 'In the line follower the left sensor sees black and the right sees white. What should the robot do?'], ['Links draai na die lyn', 'Turn left toward the line'], [['Regs draai', 'Turn right'], ['Reguit gaan sonder om te draai', 'Go straight without turning'], ['Agteruit ry en stop vir altyd', 'Reverse and stop for good']], ['Die lyn is links.', 'The line is to the left.']),
    A(3, ['’n Robot-stofsuier se aanraaksensor bots teen ’n muur. Wat sê die program?', 'A robot vacuum’s touch sensor bumps into a wall. What does the program say?'], ['As aanraking, ry agteruit en draai weg', 'If touched, reverse and turn away'], [['As aanraking, ry vinniger vorentoe', 'If touched, drive forward faster'], ['As aanraking, skakel dit af vir ’n week', 'If touched, switch off for a week'], ['As aanraking, maak ’n hou teen die muur', 'If touched, hit back at the wall']], ['Die reël wys hoe die robot reageer.', 'The rule shows how the robot responds.']),
    A(3, ['Die grondvogsensor lees “droog”. Wat moet ’n slim spuitstelsel doen?', 'The soil moisture sensor reads “dry”. What should a smart irrigation system do?'], ['Die pomp aanskakel om water te gee', 'Switch the pump on to give water'], [['Die pomp afskakel en die water spaar', 'Switch the pump off and save the water'], ['Die sensor weggooi en iets anders probeer', 'Throw the sensor away and try something else'], ['Die grond in die son laat staan om te droog', 'Leave the soil in the sun to dry']], ['Droog beteken water is nodig.', 'Dry means water is needed.']),
    A(3, ['Hoekom is ’n kamera ook ’n sensor?', 'Why is a camera also a sensor?'], ['Dit sien lig en verander dit in data', 'It senses light and turns it into data'], [['Dit hoor klanke en stoor hulle', 'It hears sounds and stores them'], ['Dit voel hitte en skakel dit af', 'It feels heat and switches it off'], ['Dit is net ’n beheerder en niks anders', 'It is just a controller and nothing else']], ['Kameras meet lig.', 'Cameras measure light.']),
    A(3, ['Hoe meet ’n ultrasoniese sensor afstand?', 'How does an ultrasonic sensor measure distance?'], ['Dit stuur klank en meet die eggo-tyd', 'It sends sound and times the echo'], [['Dit meet die kleur van die muur met ’n kamera', 'It measures the colour of the wall with a camera'], ['Dit gooi ’n bal teen die muur en tel die bons', 'It throws a ball at the wall and counts the bounce'], ['Dit gebruik ’n liniaal wat in die robot sit', 'It uses a ruler that is built into the robot']], ['Eggo-tyd gee afstand.', 'Echo time gives distance.']),
    A(3, ['Wat is terugvoer in ’n termostaat?', 'What is feedback in a thermostat?'], ['Die sensor lees die hitte en skakel die verwarmer', 'The sensor reads the heat and switches the heater'], [['Die verwarmer brand altyd op sy hoogste, dag en nag', 'The heater always burns at its highest, day and night'], ['Die gebruiker moet alles met die hand doen en dop hou', 'The user must do everything by hand and watch it'], ['Die kamer word nooit gemeet nie, net geraai', 'The room is never measured, only guessed']], ['Die uitkoms bepaal die volgende stap.', 'The outcome decides the next step.']),

    A(4, ['Die eggo van ’n ultrasoniese sensor kom ná 0,01 s terug (klank = 340 m/s). Hoe ver is die muur?', 'The echo of an ultrasonic sensor returns after 0,01 s (sound = 340 m/s). How far is the wall?'], ['1,7 m', '1,7 m'], [['3,4 m', '3,4 m'], ['34 m', '34 m'], ['0,17 m', '0,17 m']], ['340 × 0,01 = 3,4 m heen en terug; ÷ 2 = 1,7 m.', '340 × 0,01 = 3,4 m there and back; ÷ 2 = 1,7 m.']),
    A(4, ['’n Robot ry teen 0,5 m/s langs ’n lyn van 10 m. Hoe lank neem dit?', 'A robot drives at 0,5 m/s along a 10 m line. How long does it take?'], ['20 s', '20 s'], [['5 s', '5 s'], ['10 s', '10 s'], ['50 s', '50 s']], ['10 ÷ 0,5 = 20.', '10 ÷ 0,5 = 20.']),
    A(4, ['Reël: as die afstand < 20 cm, stop. Metings: 35, 28, 19, 12 cm. By watter meting stop die robot eerste?', 'Rule: if distance < 20 cm, stop. Readings: 35, 28, 19, 12 cm. At which reading does the robot stop first?'], ['19 cm', '19 cm'], [['35 cm', '35 cm'], ['28 cm', '28 cm'], ['12 cm', '12 cm']], ['19 is die eerste getal onder 20.', '19 is the first number below 20.']),
    A(4, ['Albei lyn-sensors sien wit. Wat is die beste reaksie?', 'Both line sensors see white. What is the best reaction?'], ['Stop of draai stadig om die lyn te soek', 'Stop or turn slowly to look for the line'], [['Vinniger reguit ry en hoop vir die beste', 'Drive straight faster and hope for the best'], ['Die sensors uitskakel en net gok waarheen om te gaan', 'Switch the sensors off and just guess where to go'], ['Terugry tot by die begin sonder om te kyk', 'Reverse to the start without looking']], ['Die lyn is verloor; soek veilig.', 'The line is lost; search safely.']),
    A(4, ['Hoekom kan sterk sonlig ’n ligsensor flous maak?', 'Why can strong sunlight fool a light sensor?'], ['Dit lees “helder” ongeag die voorwerp', 'It reads “bright” whatever the object'], [['Sonlig maak die sensor koud', 'Sunlight makes the sensor cold'], ['Sonlig verwyder die sensor se program', 'Sunlight removes the sensor’s program'], ['Sonlig het geen invloed op sensors nie', 'Sunlight has no effect on sensors']], ['Toets in baie toestande.', 'Test in many conditions.']),

    A(5, ['Fabriekrobotte vervang sommige take maar skep nuwe werk (onderhoud, programmering). Watter bewering is die eerlikste?', 'Factory robots replace some tasks but create new jobs (maintenance, programming). Which statement is the most honest?'], ['Outomatisering verander werk en vra nuwe vaardighede', 'Automation changes work and asks for new skills'], [['Robotte skep nooit nuwe werk nie, net minder werk vir almal', 'Robots never create new work, only less work for everyone'], ['Robotte los alle probleme op en niemand verloor ooit werk nie', 'Robots solve all problems and nobody ever loses work'], ['Outomatisering het geen invloed op mense of hul werk nie', 'Automation has no effect on people or their work']], ['Albei kante moet gesien word.', 'Both sides must be seen.']),
    A(5, ['’n Robot-hek maak ’n kind seer. Wie is verantwoordelik?', 'A robot gate hurts a child. Who is responsible?'], ['Mense: die ontwerpers en eienaars daarvan', 'People: its designers and owners'], [['Net die robot, want dit het self die besluit geneem', 'Only the robot, because it made the decision itself'], ['Net die kind, want dit het te naby aan die hek gestaan', 'Only the child, because it stood too close to the gate'], ['Niemand nie, want masjiene kan nie foute maak nie', 'Nobody, because machines cannot make mistakes']], ['’n Robot is ’n gereedskap van mense.', 'A robot is a tool of people.']),
    A(5, ['Hoekom moet jy ’n robot se program in baie toestande toets?', 'Why must you test a robot’s program in many conditions?'], ['Sensors kan deur lig of stof flous word', 'Sensors can be fooled by light or dust'], [['Toetse maak die robot slimmer van self', 'Tests make the robot smarter by themselves'], ['Een toets bewys altyd dat dit oral werk', 'One test always proves that it works everywhere'], ['Dit is net ’n reël vir klasse', 'It is only a rule for classes']], ['Die regte wêreld is minder netjies as ’n klaskamer.', 'The real world is messier than a classroom.']),
  ],
};

// ---------- diagram: anatomy of a loop (flowchart) ----------
const loopArrow = (x1: number, y1: number, x2: number, y2: number) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  return `<line x1="${x1}" y1="${y1}" x2="${x2 - 4 * Math.cos(ang)}" y2="${y2 - 4 * Math.sin(ang)}" stroke="#555" stroke-width="3"/><polygon points="${x2},${y2} ${x2 - 9 * Math.cos(ang - 0.45)},${y2 - 9 * Math.sin(ang - 0.45)} ${x2 - 9 * Math.cos(ang + 0.45)},${y2 - 9 * Math.sin(ang + 0.45)}" fill="#555"/>`;
};
const flowSvg =
  `<rect width="400" height="300" fill="#f5f5f5"/>` +
  loopArrow(200, 54, 200, 76) + loopArrow(200, 148, 200, 182) +
  `<path d="M260 206 H330 V112 H274" fill="none" stroke="#555" stroke-width="3"/><polygon points="262,112 274,106 274,118" fill="#555"/>` +
  `<path d="M142 112 H124" stroke="#555" stroke-width="3"/><polygon points="116,112 128,106 128,118" fill="#555"/>` +
  `<ellipse cx="200" cy="34" rx="52" ry="20" fill="#c8e6c9" ${S}/>` +
  `<polygon points="200,76 258,112 200,148 142,112" fill="#fff9c4" ${S}/>` +
  `<rect x="140" y="184" width="120" height="44" rx="8" fill="#bbdefb" ${S}/>` +
  `<ellipse cx="70" cy="112" rx="46" ry="20" fill="#ffccbc" ${S}/>`;

const unitTrace: Unit = {
  id: 'tech-coding-trace',
  title: B('Volg ’n program: veranderlikes, lusse en lyste', 'Trace a program: variables, loops and lists'),
  blurb: B('Voordat jy ’n program laat loop, kan jy sy uitslag met ’n potlood voorspel. Leer om kode stap vir stap te volg.', 'Before you run a program you can predict its result with a pencil. Learn to follow code step by step.'),
  pic: 'laptop',
  ages: ['9-11'],
  pages: [
    {
      title: B('Volg die waardes: die spoortabel', 'Follow the values: the trace table'),
      pic: 'memo',
      text: B(
        'Om ’n program te “volg” (trace) beteken om dit stap vir stap met ’n potlood uit te voer en die waarde van elke veranderlike neer te skryf. ’n Veranderlike is ’n naam met ’n waarde. “x = x + 1” beteken: neem die ou x, tel 1 by en bêre dit weer in x.\n\nVoorbeeld: x = 3; y = x × 2; x = y − 1. Na reël 1 is x 3. Na reël 2 is y 6. Na reël 3 is x 5. Die uitslag is x = 5 en y = 6. Skryf dit in ’n tabel met een kolom per veranderlike.',
        'To “trace” a program means to carry it out step by step with a pencil and write down the value of each variable. A variable is a name with a value. “x = x + 1” means: take the old x, add 1 and store it in x again.\n\nExample: x = 3; y = x × 2; x = y − 1. After line 1, x is 3. After line 2, y is 6. After line 3, x is 5. The result is x = 5 and y = 6. Write it in a table with one column per variable.'),
    },
    {
      title: B('Lusse en tellers', 'Loops and counters'),
      pic: 'repeat-button',
      text: B(
        'Kyk na die vloeidiagram: die ruit toets ’n voorwaarde. As dit waar is, loop die liggaam en gaan die pyl terug na die toets. As dit onwaar is, verlaat die program die lus.\n\nVoorbeeld: total = 0; vir i van 1 tot 4: total = total + i. Total word 1, 3, 6, 10. In ’n geneste lus (’n lus binne ’n lus) vermenigvuldig die telle: 2 keer { 3 keer { druk * } } druk 2 × 3 = 6 sterretjies. “Terwyl n > 0: n = n − 2” met n = 7 gee 5, 3, 1, −1 en stop dan.',
        'Look at the flowchart: the diamond tests a condition. If it is true, the body runs and the arrow goes back to the test. If it is false, the program leaves the loop.\n\nExample: total = 0; for i from 1 to 4: total = total + i. Total becomes 1, 3, 6, 10. In a nested loop (a loop inside a loop) the counts multiply: 2 times { 3 times { print * } } prints 2 × 3 = 6 stars. “While n > 0: n = n − 2” with n = 7 gives 5, 3, 1, −1 and then stops.'),
      diagram: {
        svg: flowSvg,
        parts: [
          { id: 'start', x: 200, y: 34, name: B('Begin', 'Start'), info: B('Stel die beginwaardes, soos total = 0.', 'Set the starting values, such as total = 0.') },
          { id: 'test', x: 200, y: 112, name: B('Toets (voorwaarde)', 'Test (condition)'), info: B('Is die voorwaarde waar? Ja: gaan in. Nee: uit.', 'Is the condition true? Yes: go in. No: leave.') },
          { id: 'body', x: 200, y: 206, name: B('Liggaam van die lus', 'Body of the loop'), info: B('Die stappe wat herhaal word, soos total = total + i.', 'The steps that are repeated, such as total = total + i.') },
          { id: 'back', x: 330, y: 160, name: B('Pyl terug', 'Arrow back'), info: B('Na die liggaam gaan die program terug na die toets.', 'After the body, the program goes back to the test.') },
          { id: 'exit', x: 70, y: 112, name: B('Uitgang', 'Exit'), info: B('Wanneer die voorwaarde onwaar is, gaan die program hier verder.', 'When the condition is false, the program continues here.') },
        ],
      },
    },
    {
      title: B('Lyste en indekse', 'Lists and indexes'),
      pic: 'clipboard',
      text: B(
        'Met ’n lys hou jy baie waardes onder een naam. scores = [4, 9, 2]. Elke item het ’n indeks, en tel begin by 0: scores[0] is 4, scores[1] is 9 en scores[2] is 2. Die lys het 3 items, maar die laaste indeks is 2.\n\nVerander ’n item met scores[1] = scores[1] + 1; die lys is nou [4, 10, 2]. Loop deur ’n lys met “vir elke item”: om te tel hoeveel kere 8 voorkom, hou ’n teller en tel 1 by as item = 8. Let op: in baie tale gebruik jy = om te gee ’n waarde en == om te vergelyk.',
        'With a list you keep many values under one name. scores = [4, 9, 2]. Each item has an index, and counting starts at 0: scores[0] is 4, scores[1] is 9 and scores[2] is 2. The list has 3 items, but the last index is 2.\n\nChange an item with scores[1] = scores[1] + 1; the list is now [4, 10, 2]. Go through a list with “for each item”: to count how many times 8 occurs, keep a counter and add 1 if item = 8. Note: in many languages you use = to give a value and == to compare.'),
    },
    {
      title: B('Funksies en foute opspoor', 'Functions and finding bugs'),
      pic: 'bug',
      text: B(
        '’n Funksie is ’n klein program met ’n naam. double(n) gee n × 2 terug, so double(7) is 14. Funksies kan ineen gebruik word: as g(n) = n + 3 en f(n) = n × 2, dan f(g(2)) = f(5) = 10. Werk van binne na buite.\n\nTipiese foute: een te veel of te min herhalings (off-by-one), ’n verkeerde veranderlike, ’n beginwaarde wat te hoog is, of ’n lus wat nooit eindig. Spoor foute op deur met ’n potlood te volg, klein getalle te probeer en waardes te druk.',
        'A function is a small program with a name. double(n) returns n × 2, so double(7) is 14. Functions can be nested: if g(n) = n + 3 and f(n) = n × 2, then f(g(2)) = f(5) = 10. Work from the inside out.\n\nTypical bugs: one repeat too many or too few (off-by-one), the wrong variable, a starting value that is too high, or a loop that never ends. Find bugs by tracing with a pencil, trying small numbers and printing values.'),
    },
  ],
  asks: [
    A(1, ['Wat beteken “volg” (trace) ’n program?', 'What does it mean to “trace” a program?'], ['Dit stap vir stap uitvoer en waardes skryf', 'Carry it out step by step, writing values'], [['Dit na ’n ander rekenaar kopieer en daar laat loop', 'Copy it to another computer and run it there'], ['Dit so vinnig moontlik laat loop sonder om te kyk', 'Run it as fast as possible without looking'], ['Dit in ’n ander programmeertaal vertaal en bêre', 'Translate it into another programming language and save it']], ['Volg die program soos ’n rekenaar sou.', 'Follow the program as a computer would.']),
    A(1, ['x = 4. Dan: x = x + 1. Wat is x?', 'x = 4. Then: x = x + 1. What is x?'], ['5', '5'], [['4', '4'], ['41', '41'], ['1', '1']], ['Die ou x plus 1 gee 5.', 'The old x plus 1 gives 5.']),
    A(1, ['In die lys [7, 3, 9], watter item is by indeks 0?', 'In the list [7, 3, 9], which item is at index 0?'], ['7', '7'], [['3', '3'], ['9', '9'], ['0', '0']], ['Indekse begin by 0.', 'Indexes start at 0.']),
    A(1, ['Wat is ’n “bug”?', 'What is a “bug”?'], ['’n Fout in die kode', 'A mistake in the code'], [['’n Klein diertjie in die rekenaar', 'A small animal in the computer'], ['’n Baie vinnige program', 'A very fast program'], ['’n Nuwe weergawe van die rekenaar', 'A new version of the computer']], ['Debugging is foute soek en regmaak.', 'Debugging is finding and fixing mistakes.']),

    A(2, ['x = 3; y = x × 2; x = y − 1. Wat is x en y?', 'x = 3; y = x × 2; x = y − 1. What are x and y?'], ['x = 5 en y = 6', 'x = 5 and y = 6'], [['x = 2 en y = 6', 'x = 2 and y = 6'], ['x = 3 en y = 5', 'x = 3 and y = 5'], ['x = 5 en y = 5', 'x = 5 and y = 5']], ['y = 6, dan x = 6 − 1 = 5.', 'y = 6, then x = 6 − 1 = 5.']),
    A(2, ['Herhaal 3 keer: druk *. Hoeveel sterretjies?', 'Repeat 3 times: print *. How many stars?'], ['3', '3'], [['1', '1'], ['2', '2'], ['4', '4']], ['Een * per herhaling.', 'One * per repeat.']),
    A(2, ['In [7, 3, 9], watter item is by indeks 2?', 'In [7, 3, 9], which item is at index 2?'], ['9', '9'], [['7', '7'], ['3', '3'], ['2', '2']], ['Indeks 0, 1, 2 is 7, 3, 9.', 'Index 0, 1, 2 are 7, 3, 9.']),
    A(2, ['Hoeveel items het die lys [4, 8, 15, 16]?', 'How many items does the list [4, 8, 15, 16] have?'], ['4', '4'], [['3', '3'], ['15', '15'], ['43', '43']], ['Tel die items.', 'Count the items.']),
    A(2, ['Die funksie double(n) gee n × 2 terug. Wat is double(7)?', 'The function double(n) returns n × 2. What is double(7)?'], ['14', '14'], [['9', '9'], ['72', '72'], ['7', '7']], ['7 × 2 = 14.', '7 × 2 = 14.']),
    A(2, ['Wat is ’n oneindige lus?', 'What is an infinite loop?'], ['’n Lus wat nooit ophou nie', 'A loop that never stops'], [['’n Lus met geen liggaam nie', 'A loop with no body'], ['’n Lus wat net een keer loop', 'A loop that runs only once'], ['’n Lus wat altyd vooruit en agteruit tel', 'A loop that always counts forwards and backwards']], ['Die voorwaarde word nooit onwaar nie.', 'The condition never becomes false.']),

    A(3, ['total = 0. Vir i van 1 tot 4: total = total + i. Wat is total?', 'total = 0. For i from 1 to 4: total = total + i. What is total?'], ['10', '10'], [['4', '4'], ['16', '16'], ['24', '24']], ['1 + 2 + 3 + 4 = 10.', '1 + 2 + 3 + 4 = 10.']),
    A(3, ['Herhaal 2 keer { herhaal 3 keer { druk * } }. Hoeveel sterretjies?', 'Repeat 2 times { repeat 3 times { print * } }. How many stars?'], ['6', '6'], [['5', '5'], ['8', '8'], ['3', '3']], ['2 × 3 = 6.', '2 × 3 = 6.']),
    A(3, ['n = 7. Terwyl n > 0: n = n − 2. Wat is n aan die einde?', 'n = 7. While n > 0: n = n − 2. What is n at the end?'], ['−1', '−1'], [['1', '1'], ['0', '0'], ['−2', '−2']], ['7, 5, 3, 1, −1: dit stop by −1.', '7, 5, 3, 1, −1: it stops at −1.']),
    A(3, ['scores = [4, 9, 2]. Dan scores[1] = scores[1] + 1. Wat is die lys?', 'scores = [4, 9, 2]. Then scores[1] = scores[1] + 1. What is the list?'], ['[4, 10, 2]', '[4, 10, 2]'], [['[5, 9, 2]', '[5, 9, 2]'], ['[4, 9, 3]', '[4, 9, 3]'], ['[5, 10, 3]', '[5, 10, 3]']], ['Indeks 1 is die tweede item.', 'Index 1 is the second item.']),
    A(3, ['’n Program moet 1 tot 5 druk, maar dit druk 1 tot 4 omdat die lus “van 1 tot 4” sê. Watter soort fout is dit?', 'A program must print 1 to 5, but prints 1 to 4 because the loop says “from 1 to 4”. What kind of mistake is it?'], ['Een herhaling te min (off-by-one)', 'One repeat too few (off-by-one)'], [['’n Tikfout in ’n woord', 'A typing error in a word'], ['’n Fout met die rekenaar se krag', 'An error with the computer’s power'], ['Geen fout nie, want 4 is genoeg', 'No mistake, because 4 is enough']], ['Die grens van die lus is verkeerd.', 'The loop boundary is wrong.']),
    A(3, ['teller = 0. Vir elke item in [3, 8, 5, 8]: as item = 8, teller = teller + 1. Wat is teller?', 'counter = 0. For each item in [3, 8, 5, 8]: if item = 8, counter = counter + 1. What is counter?'], ['2', '2'], [['1', '1'], ['4', '4'], ['16', '16']], ['8 kom twee keer voor.', '8 occurs twice.']),

    A(4, ['a = 2; b = 3. Herhaal 3 keer: a = a + b. Wat is a?', 'a = 2; b = 3. Repeat 3 times: a = a + b. What is a?'], ['11', '11'], [['8', '8'], ['9', '9'], ['14', '14']], ['2 + 3 + 3 + 3 = 11.', '2 + 3 + 3 + 3 = 11.']),
    A(4, ['x = 2. Terwyl x < 8: druk x; x = x + 2. Hoeveel waardes word gedruk?', 'x = 2. While x < 8: print x; x = x + 2. How many values are printed?'], ['3 (2, 4, 6)', '3 (2, 4, 6)'], [['4 (2, 4, 6, 8)', '4 (2, 4, 6, 8)'], ['2 (2, 4)', '2 (2, 4)'], ['8', '8']], ['Wanneer x 8 is, is x < 8 onwaar.', 'When x is 8, x < 8 is false.']),
    A(4, ['f(n) = n × n + 1. Wat is f(3)?', 'f(n) = n × n + 1. What is f(3)?'], ['10', '10'], [['7', '7'], ['9', '9'], ['6', '6']], ['3 × 3 = 9; 9 + 1 = 10.', '3 × 3 = 9; 9 + 1 = 10.']),
    A(4, ['g(n) = n + 3 en f(n) = n × 2. Wat is f(g(2))?', 'g(n) = n + 3 and f(n) = n × 2. What is f(g(2))?'], ['10', '10'], [['7', '7'], ['8', '8'], ['14', '14']], ['g(2) = 5; f(5) = 10.', 'g(2) = 5; f(5) = 10.']),
    A(4, ['’n Program tel [2, 4, 6] op, maar sit “total = 0” binne die lus. Wat is die uitslag?', 'A program adds [2, 4, 6], but puts “total = 0” inside the loop. What is the result?'], ['6, want total word telkens teruggestel', '6, because total is reset each time'], [['12, die regte antwoord vir al die items', '12, the right answer for all the items'], ['0, want niks word ooit getel nie', '0, because nothing is ever counted'], ['Dit gee ’n fout voordat die program loop', 'It gives an error before the program runs']], ['Net die laaste item bly oor.', 'Only the last item remains.']),

    A(5, ['maks = 0. Vir elke item in [−5, −2, −9]: as item > maks, maks = item. Wat is die uitslag, en wat is die fout?', 'max = 0. For each item in [−5, −2, −9]: if item > max, max = item. What is the result, and what is the bug?'], ['0; begin liewer met die eerste item', '0; better start with the first item'], [['−2; daar is geen fout in die program nie', '−2; there is no bug in the program'], ['−9; die lus loop agteruit deur die lys', '−9; the loop runs backwards through the list'], ['0; die lys is leeg en niks word gelees nie', '0; the list is empty and nothing is read']], ['Die beginwaarde 0 is groter as al die getalle.', 'The starting value 0 is greater than all the numbers.']),
    A(5, ['x = 10. Herhaal 3 keer: x = x ÷ 2. Wat is x?', 'x = 10. Repeat 3 times: x = x ÷ 2. What is x?'], ['1,25', '1,25'], [['2,5', '2,5'], ['5', '5'], ['0,625', '0,625']], ['10, 5, 2,5, 1,25.', '10, 5, 2,5, 1,25.']),
    A(5, ['n = 2. Terwyl n ≠ 10: n = n + 3. Hoekom is dit ’n probleem, en wat is die oplossing?', 'n = 2. While n ≠ 10: n = n + 3. Why is this a problem, and what is the fix?'], ['n is nooit 10 nie (2, 5, 8, 11): gebruik n < 10', 'n is never 10 (2, 5, 8, 11): use n < 10'], [['n bereik 10 en stop reg, daar is geen probleem nie', 'n reaches 10 and stops properly, there is no problem'], ['n begin by 2, wat nie in so ’n lus mag nie', 'n starts at 2, which is not allowed in such a loop'], ['Die lus tel agteruit tot by 0 en stop dan', 'The loop counts backwards down to 0 and then stops']], ['“Gelyk aan” kan oorgeslaan word; “kleiner as” is veiliger.', '“Equal to” can be skipped over; “less than” is safer.']),
  ],
};

// =====================================================================
export const UNITS_TECH34: Unit[] = [unitData, unitRobots, unitTrace];
