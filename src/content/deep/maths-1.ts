// Deep course "maths" (Wiskunde), units 1–10: place value, counting, rounding, mental strategies,
// column sums, number sentences, multiplication facts, 2-digit multiplication, division, word problems.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  ...(pic ? { pic } : {}),
});
/** the same text in both languages (numbers, sums) */
const S = (s: string): P => [s, s];

/** a flat square block: x, y, size, colour */
const sq = (x: number, y: number, s: number, c: string) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}" stroke="#333" stroke-width="1.5"/>`;

// ───────────────────────── Unit 1: place value to 4 digits ─────────────────────────

const grid = (x: number, y: number, w: number, h: number, nx: number, ny: number, c: string) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#333" stroke-width="2"/>`;
  for (let i = 1; i < nx; i++) s += `<path d="M${x + (w * i) / nx} ${y}V${y + h}" stroke="#333" stroke-width="0.6"/>`;
  for (let j = 1; j < ny; j++) s += `<path d="M${x} ${y + (h * j) / ny}H${x + w}" stroke="#333" stroke-width="0.6"/>`;
  return s;
};
const DIENES = `
<path d="M20 120L42 98H122L100 120Z" fill="#e4f3fb" stroke="#333" stroke-width="2"/>
<path d="M100 120L122 98V178L100 200Z" fill="#a9d3ec" stroke="#333" stroke-width="2"/>
${grid(20, 120, 80, 80, 10, 10, '#cfe8f7')}
${grid(150, 130, 56, 56, 10, 10, '#ffe3a8')}
${grid(214, 130, 56, 56, 10, 10, '#ffe3a8')}
${[0, 1, 2, 3].map((i) => grid(288 + i * 13, 130, 9, 56, 1, 10, '#cdeecb')).join('')}
${[0, 1, 2].map((i) => grid(350 + i * 14, 178, 9, 9, 1, 1, '#ffc9d6')).join('')}
<path d="M20 222H100M150 222H270M288 222H336M350 222H386" stroke="#333" stroke-width="2"/>`;

const U1: Unit = {
  id: 'maths-place-value',
  title: B('Plekwaarde tot 4 syfers', 'Place value to 4 digits'),
  blurb: B('Dieselfde syfer kan 7 of 700 beteken. Hoe weet jy?', 'The same digit can mean 7 or 700. How do you know?'),
  pic: 'abacus',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 4, term: 2, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }],
  pages: [
    {
      title: B('Vier plekke', 'Four places'),
      text: B(
        'Ons skryf elke getal met net tien syfers: 0 tot 9. Die plek van die syfer bepaal sy waarde.\n\nIn ŉ getal met vier syfers is die plekke, van regs na links: ene, tiene, honderde en duisende. Tien ene maak een tien, tien tiene maak een honderd, en tien honderde maak een duisend.',
        'We write every number with just ten digits: 0 to 9. The place of a digit decides its value.\n\nIn a number with four digits the places, from right to left, are: ones, tens, hundreds and thousands. Ten ones make one ten, ten tens make one hundred, and ten hundreds make one thousand.',
      ),
      diagram: {
        svg: DIENES,
        parts: [
          { id: 'thou', x: 60, y: 160, name: B('Duisend-blok', 'Thousand block'), info: B('Een groot blok is 1 000. Dit is 10 honderde-plate.', 'One big cube is 1 000. It is 10 flats of one hundred.') },
          { id: 'hund', x: 178, y: 158, name: B('Honderd-plate', 'Hundred flats'), info: B('Elke plat blok is 100. Twee plate is 200.', 'Each flat block is 100. Two flats are 200.') },
          { id: 'tens', x: 307, y: 158, name: B('Tien-staafies', 'Ten rods'), info: B('Elke staafie is 10. Vier staafies is 40.', 'Each rod is 10. Four rods are 40.') },
          { id: 'ones', x: 368, y: 183, name: B('Ene-blokkies', 'Ones'), info: B('Elke klein blokkie is 1. Drie blokkies is 3. Saam is dit 1 243.', 'Each small cube is 1. Three cubes are 3. Together this is 1 243.') },
        ],
      },
      fun: B('Tafelberg is 1 086 m hoog: een duisend, nul honderde, agt tiene en ses ene.', 'Table Mountain is 1 086 m high: one thousand, no hundreds, eight tens and six ones.'),
    },
    {
      title: B('Die waarde van ŉ syfer', 'The value of a digit'),
      text: B(
        'In 4 719 is die 7 nie sewe nie. Dit staan op die honderde-plek, so sy waarde is 700. Die 4 is 4 000, die 1 is 10 en die 9 is 9.\n\nDie syfer self bly dieselfde, maar die waarde verander met die plek. Daarom is die 4 in 4 719 baie meer werd as die 4 in 9 174 (wat net 4 ene is).',
        'In 4 719 the 7 is not seven. It stands in the hundreds place, so its value is 700. The 4 is 4 000, the 1 is 10 and the 9 is 9.\n\nThe digit itself stays the same, but its value changes with its place. That is why the 4 in 4 719 is worth far more than the 4 in 9 174 (which is just 4 ones).',
      ),
      pic: 'input-numbers',
    },
    {
      title: B('Uitgebreide notasie', 'Expanded notation'),
      text: B(
        'Ons kan ŉ getal uitmekaar haal volgens plekwaarde. Dit heet uitgebreide notasie.\n\n5 306 = 5 000 + 300 + 6\n\nHier is daar geen tiene nie, so jy skryf nie ŉ tien-term nie. Om ŉ getal op te bou, doen jy die omgekeerde: 3 000 + 40 + 6 000 + 7 = 9 047 (3 000 + 6 000 = 9 000; en 40 + 7 = 47).',
        'We can pull a number apart by place value. This is called expanded notation.\n\n5 306 = 5 000 + 300 + 6\n\nHere there are no tens, so you do not write a tens term. To build a number you do the opposite: 3 000 + 40 + 6 000 + 7 = 9 047 (3 000 + 6 000 = 9 000; and 40 + 7 = 47).',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Nul hou die plek oop', 'Zero holds the place'),
      text: B(
        'Wat as daar niks in ŉ plek is nie? Dan skryf ons ŉ 0. Dit hou die plek oop sodat die ander syfers op die regte plekke bly.\n\n"Vier duisend en sestig" is 4 060: vier duisende, nul honderde, ses tiene, nul ene. 4 600 is iets anders: vier duisend ses honderd.',
        'What if a place is empty? Then we write a 0. It holds the place so that the other digits stay in the right places.\n\n"Four thousand and sixty" is 4 060: four thousands, no hundreds, six tens, no ones. 4 600 is something else: four thousand six hundred.',
      ),
      pic: 'keycap-0',
    },
    {
      title: B('Tot tienduisend', 'Up to ten thousand'),
      text: B(
        'Een meer as 9 999 is 10 000: tien duisende. Die plek links van die duisende is die tienduisende.\n\nOm vinnig te dink: 52 tiene is 520 (want 50 tiene is 500 en 2 tiene is 20). En 3 400 bestaan uit 340 tiene of 34 honderde.',
        'One more than 9 999 is 10 000: ten thousands. The place to the left of the thousands is the ten-thousands.\n\nFor quick thinking: 52 tens is 520 (because 50 tens is 500 and 2 tens is 20). And 3 400 is made of 340 tens or 34 hundreds.',
      ),
      pic: 'abacus',
    },
  ],
  asks: [
    k(1, ['Wat is die waarde van die 7 in 4 719?', 'What is the value of the 7 in 4 719?'], S('700'), [S('7'), S('70'), S('7 000')], ['Die 7 staan op die honderde-plek: 7 × 100 = 700.', 'The 7 is in the hundreds place: 7 × 100 = 700.']),
    k(1, ['Watter syfer staan op die tiene-plek in 6 054?', 'Which digit is in the tens place in 6 054?'], S('5'), [S('6'), S('0'), S('4')], ['Van regs: 4 is ene, 5 is tiene, 0 is honderde, 6 is duisende.', 'From the right: 4 is ones, 5 is tens, 0 is hundreds, 6 is thousands.']),
    k(1, ['Watter getal is 5 000 + 300 + 6?', 'Which number is 5 000 + 300 + 6?'], S('5 306'), [S('5 360'), S('5 036'), S('536')], ['Daar is geen tiene nie, so die tiene-plek kry ŉ 0.', 'There are no tens, so the tens place gets a 0.']),
    k(1, ['Hoeveel duisende is daar in 8 427?', 'How many thousands are there in 8 427?'], S('8'), [S('4'), S('84'), S('427')], ['Die 8 staan op die duisende-plek.', 'The 8 is in the thousands place.']),
    k(2, ['Hoe skryf ons 7 408 in uitgebreide notasie?', 'How do we write 7 408 in expanded notation?'], S('7 000 + 400 + 8'), [S('7 000 + 40 + 8'), S('700 + 400 + 8'), S('7 000 + 400 + 80')], ['Die 4 is op die honderde-plek (400) en die 8 op die ene-plek.', 'The 4 is in the hundreds place (400) and the 8 is in the ones place.']),
    k(2, ['Hoe skryf ons "vier duisend en sestig" in syfers?', 'How do we write "four thousand and sixty" in digits?'], S('4 060'), [S('4 600'), S('4 006'), S('460')], ['Sestig is 6 tiene, en daar is geen honderde nie.', 'Sixty is 6 tens, and there are no hundreds.']),
    k(2, ['Wat is die grootste getal wat jy met die syfers 3, 7, 0 en 5 kan maak (elk een keer)?', 'What is the biggest number you can make with the digits 3, 7, 0 and 5 (each once)?'], S('7 530'), [S('7 350'), S('7 053'), S('5 730')], ['Sit die grootste syfer op die grootste plek: 7, dan 5, dan 3, dan 0.', 'Put the biggest digit in the biggest place: 7, then 5, then 3, then 0.']),
    k(2, ['Ek het 52 tiene. Watter getal is dit?', 'I have 52 tens. What number is that?'], S('520'), [S('52'), S('5 200'), S('250')], ['52 × 10 = 520.', '52 × 10 = 520.']),
    k(2, ['Bereken 3 000 + 40 + 6 000 + 7.', 'Work out 3 000 + 40 + 6 000 + 7.'], S('9 047'), [S('3 467'), S('9 407'), S('9 470')], ['3 000 + 6 000 = 9 000 en 40 + 7 = 47, saam 9 047.', '3 000 + 6 000 = 9 000 and 40 + 7 = 47, together 9 047.']),
    k(2, ['Wat is een meer as 4 999?', 'What is one more than 4 999?'], S('5 000'), [S('5 999'), S('4 990'), S('5 100')], ['Die 9 ene word 10 ene, en die verandering loop deur tot by die duisende.', 'The 9 ones become 10 ones, and the change carries all the way up to the thousands.']),
    k(3, ['Mia skryf "vier duisend en sestig" as 4 600. Watter stelling is reg?', 'Mia writes "four thousand and sixty" as 4 600. Which statement is correct?'], ['4 600 sê ses honderde; die sestig moet op die tiene-plek wees: 4 060.', '4 600 says six hundreds; the sixty must be in the tens place: 4 060.'], [['Sy moes 4 006 geskryf het, want sestig is ses ene.', 'She should have written 4 006, because sixty is six ones.'], ['Sy moes 460 geskryf het, want duisend skryf ŉ mens nie.', 'She should have written 460, because you do not write the thousand.'], ['Sy is reg: 4 600 is vier duisend en sestig.', 'She is right: 4 600 is four thousand and sixty.']], ['Ses tiene is 60; ses honderde is 600.', 'Six tens is 60; six hundreds is 600.']),
    k(3, ['Wat doen die 0 in 5 306?', 'What does the 0 do in 5 306?'], ['Dit wys dat daar geen tiene is nie en hou die 3 op die honderde-plek.', 'It shows there are no tens and keeps the 3 in the hundreds place.'], [['Dit maak die getal groter.', 'It makes the number bigger.'], ['Dit beteken die getal is 50 306.', 'It means the number is 50 306.'], ['Dit doen niks; jy kan dit uitlaat.', 'It does nothing; you can leave it out.']], ['As jy die 0 uitlaat, word dit 536, ŉ heeltemal ander getal.', 'If you leave the 0 out it becomes 536, a completely different number.']),
    k(3, ['In watter getal staan die 7 op die honderde-plek?', 'In which number is the 7 in the hundreds place?'], S('1 712'), [S('7 120'), S('2 071'), S('4 357')], ['In 1 712 is die syfers van links: 1 duisend, 7 honderde, 1 tien, 2 ene.', 'In 1 712 the digits from the left are: 1 thousand, 7 hundreds, 1 ten, 2 ones.']),
    k(3, ['2 honderde, 14 tiene en 9 ene is saam watter getal?', '2 hundreds, 14 tens and 9 ones together make which number?'], S('349'), [S('2 149'), S('439'), S('3 049')], ['200 + 140 + 9 = 349. Veertien tiene is 140.', '200 + 140 + 9 = 349. Fourteen tens is 140.']),
    k(3, ['In watter getal het die syfer 8 die grootste waarde?', 'In which number does the digit 8 have the greatest value?'], S('8 100'), [S('3 801'), S('2 080'), S('5 008')], ['Die 8 is 8 000, 800, 80 en 8 in die vier getalle.', 'The 8 is worth 8 000, 800, 80 and 8 in the four numbers.']),
    k(3, ['Hoeveel honderde is daar in 4 000?', 'How many hundreds are there in 4 000?'], S('40'), [S('4'), S('400'), S('10')], ['10 honderde maak 1 000, so 4 000 is 40 honderde.', '10 hundreds make 1 000, so 4 000 is 40 hundreds.']),
    k(4, ['Neem 6 095. Tel 1 tien by en trek dan 1 duisend af. Watter getal kry jy?', 'Take 6 095. Add 1 ten and then take away 1 thousand. Which number do you get?'], S('5 105'), [S('5 095'), S('5 195'), S('6 195')], ['6 095 + 10 = 6 105; 6 105 − 1 000 = 5 105.', '6 095 + 10 = 6 105; 6 105 − 1 000 = 5 105.']),
    k(4, ['Lerato skryf 4 000 + 90 + 7 as 4 907. Watter stelling is reg?', 'Lerato writes 4 000 + 90 + 7 as 4 907. Which statement is correct?'], ['Die antwoord is 4 097; 90 is nege tiene, so die 9 gaan op die tiene-plek.', 'The answer is 4 097; 90 is nine tens, so the 9 goes in the tens place.'], [['4 907 is reg, want 9 kom voor 7.', '4 907 is right, because 9 comes before 7.'], ['Die antwoord is 4 970.', 'The answer is 4 970.'], ['Die antwoord is 497, want daar is geen honderde nie.', 'The answer is 497, because there are no hundreds.']], ['Daar is geen honderde nie, so die honderde-plek kry ŉ 0.', 'There are no hundreds, so the hundreds place gets a 0.']),
    k(4, ['Wat is die kleinste 4-syfer-getal waarin al die syfers verskil?', 'What is the smallest 4-digit number in which all the digits are different?'], S('1 023'), [S('1 000'), S('1 234'), S('1 032')], ['Begin met 1 op die duisende-plek (nie 0 nie), dan 0, 2, 3 so klein as moontlik.', 'Start with 1 in the thousands place (not 0), then 0, 2, 3 as small as possible.']),
    k(4, ['Hoeveel tiene is daar in 3 400?', 'How many tens are there in 3 400?'], S('340'), [S('34'), S('3 040'), S('400')], ['3 400 ÷ 10 = 340.', '3 400 ÷ 10 = 340.']),
    k(4, ['Hoeveel verskillende 4-syfer-getalle kan jy maak met 1, 2, 3 en 4 (elk een keer) as die 4 op die duisende-plek moet wees?', 'How many different 4-digit numbers can you make with 1, 2, 3 and 4 (each once) if the 4 must be in the thousands place?'], S('6'), [S('4'), S('8'), S('24')], ['Skryf hulle op: 4 123, 4 132, 4 213, 4 231, 4 312, 4 321.', 'Write them out: 4 123, 4 132, 4 213, 4 231, 4 312, 4 321.']),
    k(5, ['Ek is ŉ 4-syfer-getal. My duisende-syfer is 3. My honderde-syfer is dubbel my duisende-syfer. My tiene-syfer is 0 en my ene-syfer is 5. Wie is ek?', 'I am a 4-digit number. My thousands digit is 3. My hundreds digit is double my thousands digit. My tens digit is 0 and my ones digit is 5. Who am I?'], S('3 605'), [S('3 650'), S('3 065'), S('6 305')], ['Dubbel 3 is 6, so honderde = 6: 3 duisende, 6 honderde, 0 tiene, 5 ene.', 'Double 3 is 6, so hundreds = 6: 3 thousands, 6 hundreds, 0 tens, 5 ones.']),
    k(5, ['10 tiene is 100 en 10 honderde is 1 000. Wat is 10 duisende?', '10 tens is 100 and 10 hundreds is 1 000. What is 10 thousands?'], S('10 000'), [S('100 000'), S('1 000'), S('9 999')], ['Elke keer as jy tien van een plek het, word dit een van die volgende plek.', 'Each time you have ten of one place, it becomes one of the next place.']),
    k(5, ['Wat is die grootste getal wat jy met die syfers 2, 0, 5 en 9 kan maak (elk een keer) as die 0 op die honderde-plek moet wees?', 'What is the biggest number you can make with the digits 2, 0, 5 and 9 (each once) if the 0 must be in the hundreds place?'], S('9 052'), [S('9 520'), S('9 025'), S('5 092')], ['Duisende 9, honderde 0; dan die groter van die twee oorblywende (5) op die tiene-plek.', 'Thousands 9, hundreds 0; then the bigger of the two remaining digits (5) in the tens place.']),
  ],
};

// ───────────────────────── Unit 2: counting, even and odd, multiples ─────────────────────────

const HOPS = (() => {
  let s = '<path d="M20 190H380" stroke="#333" stroke-width="3"/>';
  for (let i = 0; i <= 10; i++) {
    const x = 20 + i * 36;
    s += `<path d="M${x} 182V198" stroke="#333" stroke-width="2"/><circle cx="${x}" cy="190" r="${i % 2 === 0 ? 7 : 5}" fill="${i % 2 === 0 ? '#ffc48a' : '#cfe8f7'}" stroke="#333" stroke-width="1.5"/>`;
    if (i < 10) s += `<path d="M${x + 4} 184Q${x + 18} 130 ${x + 32} 184" fill="none" stroke="#d9822b" stroke-width="3"/><path d="M${x + 32} 184l-7 -6M${x + 32} 184l1 -9" stroke="#d9822b" stroke-width="3"/>`;
  }
  return s;
})();

const dotsRow = (n: number, y: number, c: string, lone: string) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const pair = Math.floor(i / 2);
    const single = n % 2 === 1 && i === n - 1;
    const x = 40 + pair * 85 + (i % 2) * 34;
    if (!single && i % 2 === 0) s += `<rect x="${x - 17}" y="${y - 20}" width="68" height="40" rx="20" fill="#fff8e1" stroke="#333" stroke-width="1.5"/>`;
    s += `<circle cx="${x}" cy="${y}" r="13" fill="${single ? lone : c}" stroke="#333" stroke-width="2"/>`;
  }
  return s;
};
const PAIRS = dotsRow(8, 90, '#a9d3ec', '#ffb38a') + dotsRow(7, 200, '#a9d3ec', '#ffb38a');

const U2: Unit = {
  id: 'maths-counting-multiples',
  title: B('Tel, ewe en onewe getalle, veelvoude', 'Skip counting, even and odd, multiples'),
  blurb: B('Spring in 25s, 50s en 100s, en leer watter getalle in die tafels woon.', 'Hop in 25s, 50s and 100s, and find which numbers live in the tables.'),
  pic: 'keycap-10',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 4, term: 1, subject: 'Mathematics', topic: 'Multiples and factors' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Properties of whole numbers' }],
  pages: [
    {
      title: B('Spring-tel', 'Skip counting'),
      text: B(
        'Jy hoef nie een vir een te tel nie. Jy kan in 2s, 3s, 5s, 10s, 25s, 50s of 100s tel. Elke "sprong" is ewe groot, en die getalle wat jy sê is die veelvoude van die sprong-grootte.\n\nTel in 5s: 0, 5, 10, 15, 20 … Tel in 25s: 150, 175, 200, 225 … Tel terug in 50s: 1 000, 950, 900, 850 …',
        'You do not have to count one by one. You can count in 2s, 3s, 5s, 10s, 25s, 50s or 100s. Each "hop" is equally big, and the numbers you say are the multiples of the hop size.\n\nCount in 5s: 0, 5, 10, 15, 20 … Count in 25s: 150, 175, 200, 225 … Count back in 50s: 1 000, 950, 900, 850 …',
      ),
      diagram: {
        svg: HOPS,
        parts: [
          { id: 'start', x: 20, y: 190, name: B('Begin by 0', 'Start at 0'), info: B('Die eerste punt op die getallelyn is 0.', 'The first point on the number line is 0.') },
          { id: 'hop', x: 74, y: 156, name: B('Een sprong', 'One hop'), info: B('Elke boog is een sprong van 5. Alle spronge is ewe lank.', 'Each arc is one hop of 5. All the hops are equally long.') },
          { id: 'ten', x: 92, y: 190, name: B('Na 2 spronge', 'After 2 hops'), info: B('2 spronge van 5 is 10.', '2 hops of 5 is 10.') },
          { id: 'end', x: 380, y: 190, name: B('Na 10 spronge', 'After 10 hops'), info: B('10 spronge van 5 is 50.', '10 hops of 5 is 50.') },
        ],
      },
    },
    {
      title: B('Begin waar jy wil', 'Start anywhere'),
      text: B(
        'Spring-tel hoef nie by 0 te begin nie. Tel in 5s vanaf 27: 27, 32, 37, 42 … Die verskil tussen twee getalle langs mekaar is altyd 5.\n\nTel terug deur af te trek: 4 350, 4 250, 4 150 … is terugtel in 100s. Let op wat verander: net die honderde-syfer. Die ander syfers bly dieselfde.',
        'Skip counting does not have to start at 0. Count in 5s from 27: 27, 32, 37, 42 … The difference between two neighbouring numbers is always 5.\n\nCount back by subtracting: 4 350, 4 250, 4 150 … is counting back in 100s. Notice what changes: only the hundreds digit. The other digits stay the same.',
      ),
      pic: 'footprints',
    },
    {
      title: B('Ewe en onewe getalle', 'Even and odd numbers'),
      text: B(
        'ŉ Ewe getal kan in twee gelyke dele verdeel word, of in pare. ŉ Onewe getal laat een oor. Kyk net na die laaste syfer: 0, 2, 4, 6 of 8 beteken ewe; 1, 3, 5, 7 of 9 beteken onewe. So 1 748 is ewe, want 8 is ewe.\n\newe + ewe = ewe; onewe + onewe = ewe (7 + 9 = 16); ewe + onewe = onewe.',
        'An even number can be shared into two equal parts, or put into pairs. An odd number leaves one over. Just look at the last digit: 0, 2, 4, 6 or 8 means even; 1, 3, 5, 7 or 9 means odd. So 1 748 is even, because 8 is even.\n\neven + even = even; odd + odd = even (7 + 9 = 16); even + odd = odd.',
      ),
      diagram: {
        svg: PAIRS,
        parts: [
          { id: 'pair', x: 57, y: 90, name: B('ŉ Paar', 'A pair'), info: B('Twee blokkies wat saamhoort. Ewe getalle bestaan net uit pare.', 'Two counters that belong together. Even numbers are made only of pairs.') },
          { id: 'even', x: 329, y: 90, name: B('Ewe getal: 8', 'Even number: 8'), info: B('Al die blokkies het ŉ maat: 4 pare, niks oor.', 'Every counter has a partner: 4 pairs, nothing left over.') },
          { id: 'odd7', x: 127, y: 200, name: B('Onewe getal: 7', 'Odd number: 7'), info: B('3 pare en een alleen: 7 is onewe.', '3 pairs and one on its own: 7 is odd.') },
          { id: 'lone', x: 295, y: 200, name: B('Die een wat oorbly', 'The odd one out'), info: B('Hierdie blokkie het geen maat nie. Dis wat ŉ getal onewe maak.', 'This counter has no partner. That is what makes a number odd.') },
        ],
      },
      fun: B('ŉ Minibus-taxi in Suid-Afrika het gewoonlik 15 sitplekke: ŉ onewe getal!', 'A minibus taxi in South Africa usually has 15 seats: an odd number!'),
    },
    {
      title: B('Veelvoude', 'Multiples'),
      text: B(
        'Die veelvoude van ŉ getal is die getalle in sy tafel: die veelvoude van 6 is 6, 12, 18, 24, 30, 36, 42 … Die 7de veelvoud van 6 is 6 × 7 = 42.\n\nSommige getalle is veelvoude van twee getalle. 30 is ŉ veelvoud van 3 (3 × 10) en van 5 (5 × 6). Die kleinste getal wat ŉ veelvoud van albei is, is die kleinste gemene veelvoud: vir 4 en 6 is dit 12.',
        'The multiples of a number are the numbers in its times table: the multiples of 6 are 6, 12, 18, 24, 30, 36, 42 … The 7th multiple of 6 is 6 × 7 = 42.\n\nSome numbers are multiples of two numbers. 30 is a multiple of 3 (3 × 10) and of 5 (5 × 6). The smallest number that is a multiple of both is the lowest common multiple: for 4 and 6 it is 12.',
      ),
      pic: 'multiply',
    },
  ],
  asks: [
    k(1, ['Tel verder: 150, 175, 200, __', 'Continue: 150, 175, 200, __'], S('225'), [S('215'), S('250'), S('220')], ['Die sprong is 25: 200 + 25 = 225.', 'The hop is 25: 200 + 25 = 225.']),
    k(1, ['Tel terug in 50s: 1 000, 950, 900, __', 'Count back in 50s: 1 000, 950, 900, __'], S('850'), [S('800'), S('890'), S('950')], ['900 − 50 = 850.', '900 − 50 = 850.']),
    k(1, ['Watter getal is ewe?', 'Which number is even?'], S('48'), [S('37'), S('55'), S('91')], ['48 eindig op 8, ŉ ewe syfer.', '48 ends in 8, an even digit.']),
    k(1, ['Watter getal is ŉ veelvoud van 4?', 'Which number is a multiple of 4?'], S('24'), [S('14'), S('18'), S('30')], ['4 × 6 = 24.', '4 × 6 = 24.']),
    k(2, ['Tel in 5s vanaf 27: 27, 32, 37, __', 'Count in 5s from 27: 27, 32, 37, __'], S('42'), [S('40'), S('47'), S('45')], ['37 + 5 = 42.', '37 + 5 = 42.']),
    k(2, ['Wat soort getal kry jy as jy 7 + 9 bereken?', 'What kind of number do you get when you work out 7 + 9?'], ['ŉ Ewe getal (16)', 'An even number (16)'], [['ŉ Onewe getal (15)', 'An odd number (15)'], ['ŉ Onewe getal (17)', 'An odd number (17)'], ['Dit hang af van die getalle', 'It depends on the numbers']], ['Onewe + onewe maak altyd ewe: twee enkeles vorm ŉ paar.', 'Odd + odd is always even: the two odd ones out make a pair.']),
    k(2, ['Watter som het ŉ onewe antwoord?', 'Which sum has an odd answer?'], S('12 + 15'), [S('14 + 18'), S('9 + 7'), S('20 + 6')], ['ewe + onewe = onewe: 12 + 15 = 27.', 'even + odd = odd: 12 + 15 = 27.']),
    k(2, ['Watter getal is ŉ veelvoud van sowel 3 as 5?', 'Which number is a multiple of both 3 and 5?'], S('30'), [S('25'), S('33'), S('40')], ['3 × 10 = 30 en 5 × 6 = 30.', '3 × 10 = 30 and 5 × 6 = 30.']),
    k(2, ['Wat is die 7de veelvoud van 6?', 'What is the 7th multiple of 6?'], S('42'), [S('36'), S('48'), S('13')], ['6 × 7 = 42.', '6 × 7 = 42.']),
    k(2, ['Tel terug in 25s: 200, 175, 150, __', 'Count back in 25s: 200, 175, 150, __'], S('125'), [S('100'), S('130'), S('145')], ['150 − 25 = 125.', '150 − 25 = 125.']),
    k(3, ['Watter getal sal in hierdie patroon wees: 6, 12, 18, 24, …?', 'Which number will be in this pattern: 6, 12, 18, 24, …?'], S('42'), [S('40'), S('50'), S('56')], ['Die patroon is die 6-tafel; 42 = 6 × 7.', 'The pattern is the 6 times table; 42 = 6 × 7.']),
    k(3, ['Zodwa tel in 50s vanaf 120. Watter getal sal sy sê?', 'Zodwa counts in 50s from 120. Which number will she say?'], S('320'), [S('330'), S('350'), S('400')], ['120, 170, 220, 270, 320 …: al die getalle eindig op 20 of 70.', '120, 170, 220, 270, 320 …: all the numbers end in 20 or 70.']),
    k(3, ['Wat gebeur altyd as jy drie onewe getalle bymekaartel, soos 5 + 7 + 9?', 'What always happens when you add three odd numbers, like 5 + 7 + 9?'], ['Die antwoord is onewe (21).', 'The answer is odd (21).'], [['Die antwoord is ewe.', 'The answer is even.'], ['Die antwoord is ŉ veelvoud van 3.', 'The answer is a multiple of 3.'], ['Dit hang af watter getalle jy kies.', 'It depends which numbers you choose.']], ['Twee onewe getalle maak ewe; ewe + onewe is onewe.', 'Two odd numbers make an even number; even + odd is odd.']),
    k(3, ['Hoeveel veelvoude van 5 is daar van 1 tot 50?', 'How many multiples of 5 are there from 1 to 50?'], S('10'), [S('9'), S('11'), S('5')], ['5, 10, 15 … 50: dit is die 1ste tot die 10de veelvoud.', '5, 10, 15 … 50: these are the 1st to the 10th multiples.']),
    k(3, ['Watter getal is NIE ŉ veelvoud van 8 nie?', 'Which number is NOT a multiple of 8?'], S('76'), [S('48'), S('56'), S('80')], ['8 × 9 = 72 en 8 × 10 = 80, so 76 val tussenin.', '8 × 9 = 72 and 8 × 10 = 80, so 76 falls in between.']),
    k(3, ['Watter getal ontbreek? 2 508, 2 518, 2 528, __, 2 548', 'Which number is missing? 2 508, 2 518, 2 528, __, 2 548'], S('2 538'), [S('2 540'), S('2 535'), S('2 638')], ['Die sprong is 10; net die tiene-syfer verander.', 'The hop is 10; only the tens digit changes.']),
    k(4, ['Ayanda sê 1 748 is onewe omdat daar ŉ 7 in is. Is sy reg?', 'Ayanda says 1 748 is odd because it has a 7 in it. Is she right?'], ['Nee. Net die laaste syfer tel: 8 is ewe, so 1 748 is ewe.', 'No. Only the last digit counts: 8 is even, so 1 748 is even.'], [['Ja, een onewe syfer maak die hele getal onewe.', 'Yes, one odd digit makes the whole number odd.'], ['Ja, want 7 is die grootste syfer.', 'Yes, because 7 is the biggest digit.'], ['Nee, want 1 748 is ŉ veelvoud van 5.', 'No, because 1 748 is a multiple of 5.']], ['Die ander plekke (1 000, 700, 40) is almal ewe getalle van tiene en meer.', 'The other places (1 000, 700, 40) are all even amounts of tens or more.']),
    k(4, ['Wat is die kleinste getal (groter as 0) wat ŉ veelvoud van sowel 4 as 6 is?', 'What is the smallest number (bigger than 0) that is a multiple of both 4 and 6?'], S('12'), [S('24'), S('8'), S('36')], ['Die 4-tafel: 4, 8, 12 … die 6-tafel: 6, 12 … Die eerste ooreenkoms is 12.', 'The 4 table: 4, 8, 12 … the 6 table: 6, 12 … The first match is 12.']),
    k(4, ['Sbu tel in 6s en Ntombi in 9s, albei vanaf 0. Watter is die eerste getal (behalwe 0) wat albei sê?', 'Sbu counts in 6s and Ntombi in 9s, both from 0. What is the first number (apart from 0) that they both say?'], S('18'), [S('54'), S('36'), S('12')], ['6, 12, 18 en 9, 18: die eerste ooreenkoms is 18.', '6, 12, 18 and 9, 18: the first match is 18.']),
    k(4, ['Jy tel terug in 100s vanaf 4 350. Watter getal sê jy?', 'You count back in 100s from 4 350. Which number do you say?'], S('3 950'), [S('3 940'), S('3 905'), S('3 975')], ['4 350, 4 250, 4 150, 4 050, 3 950: die tiene-syfer bly 5.', '4 350, 4 250, 4 150, 4 050, 3 950: the tens digit stays 5.']),
    k(4, ['Die som van twee ewe getalle en een onewe getal is altyd…', 'The sum of two even numbers and one odd number is always…'], ['onewe', 'odd'], [['ewe', 'even'], ['ŉ veelvoud van 3', 'a multiple of 3'], ['groter as 100', 'bigger than 100']], ['Twee ewe getalle gee ewe; ewe + onewe is onewe (14 + 26 + 9 = 49).', 'Two even numbers give even; even + odd is odd (14 + 26 + 9 = 49).']),
    k(5, ['ŉ Taxi vervoer 15 mense. Watter totaal kan presies met volle taxi\'s vervoer word?', 'A taxi carries 15 people. Which total can be carried exactly in full taxis?'], S('45'), [S('50'), S('100'), S('110')], ['Die totaal moet ŉ veelvoud van 15 wees: 15 × 3 = 45.', 'The total must be a multiple of 15: 15 × 3 = 45.']),
    k(5, ['Een bus vertrek elke 6 minute, ŉ ander elke 8 minute. Om 08:00 vertrek albei. Hoe lank daarna vertrek hulle weer saam?', 'One bus leaves every 6 minutes, another every 8 minutes. Both leave at 08:00. How long afterwards do they leave together again?'], ['24 minute', '24 minutes'], [['14 minute', '14 minutes'], ['48 minute', '48 minutes'], ['12 minute', '12 minutes']], ['Die kleinste gemene veelvoud van 6 en 8 is 24 (6 × 4 en 8 × 3).', 'The lowest common multiple of 6 and 8 is 24 (6 × 4 and 8 × 3).']),
    k(5, ['Ek is onewe, ŉ veelvoud van 5 en van 3, en tussen 40 en 60. Wie is ek?', 'I am odd, a multiple of 5 and of 3, and between 40 and 60. Who am I?'], S('45'), [S('55'), S('50'), S('51')], ['Veelvoude van 15: 15, 30, 45, 60. Net 45 is tussen 40 en 60 en onewe.', 'Multiples of 15: 15, 30, 45, 60. Only 45 is between 40 and 60 and odd.']),
  ],
};

// ───────────────────────── Unit 3: compare, order, round ─────────────────────────

const ROUND_LINE = (() => {
  let s = '<rect x="30" y="150" width="170" height="40" fill="#cfe8f7" opacity="0.9"/><rect x="200" y="150" width="170" height="40" fill="#ffd9b0" opacity="0.9"/>';
  s += '<path d="M30 190H370" stroke="#333" stroke-width="3"/>';
  for (let i = 0; i <= 10; i++) s += `<path d="M${30 + i * 34} ${i % 5 === 0 ? 176 : 182}V198" stroke="#333" stroke-width="2"/>`;
  s += '<path d="M200 140V204" stroke="#333" stroke-width="3" stroke-dasharray="6 4"/>';
  s += '<circle cx="268" cy="190" r="9" fill="#e8665f" stroke="#333" stroke-width="2"/>';
  s += '<path d="M268 172Q319 100 370 168" fill="none" stroke="#d9822b" stroke-width="3"/><path d="M370 168l-9 -2M370 168l-3 -9" stroke="#d9822b" stroke-width="3"/>';
  return s;
})();

const U3: Unit = {
  id: 'maths-compare-round',
  title: B('Vergelyk, orden en rond af', 'Compare, order and round'),
  blurb: B('Watter getal is groter, en wanneer is "ongeveer" goed genoeg?', 'Which number is bigger, and when is "about" good enough?'),
  pic: 'balance-scale',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 4, term: 2, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }, { grade: 5, term: 2, subject: 'Mathematics', topic: 'Whole numbers: counting, ordering, comparing, representing and place value' }],
  pages: [
    {
      title: B('Watter een is groter?', 'Which one is bigger?'),
      text: B(
        'Om twee getalle te vergelyk, begin by die grootste plek, links. Die eerste plek waar die syfers verskil, besluit.\n\n5 431 en 5 413: die duisende (5) en honderde (4) is dieselfde, maar by die tiene is 3 > 1. Dus is 5 431 > 5 413.\n\nTekens: > beteken "groter as", < beteken "kleiner as", = beteken "dieselfde as".',
        'To compare two numbers, start at the biggest place, on the left. The first place where the digits differ decides.\n\n5 431 and 5 413: the thousands (5) and hundreds (4) are the same, but at the tens 3 > 1. So 5 431 > 5 413.\n\nSigns: > means "greater than", < means "smaller than", = means "the same as".',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('In volgorde plaas', 'Putting in order'),
      text: B(
        'Om getalle van klein na groot te orden (stygende volgorde) vergelyk jy hulle een plek op ŉ slag.\n\n3 099, 3 909, 3 090, 3 990: almal het 3 duisende. Kyk na die honderde: 0, 9, 0, 9. Die twee met 0 is kleiner, en daarvan het 3 090 minder ene as 3 099. Volgorde: 3 090; 3 099; 3 909; 3 990.\n\nVan groot na klein heet dalende volgorde.',
        'To order numbers from small to big (ascending order) you compare them one place at a time.\n\n3 099, 3 909, 3 090, 3 990: all have 3 thousands. Look at the hundreds: 0, 9, 0, 9. The two with 0 are smaller, and of those 3 090 has fewer ones than 3 099. Order: 3 090; 3 099; 3 909; 3 990.\n\nFrom big to small is called descending order.',
      ),
      pic: 'input-numbers',
    },
    {
      title: B('Afronding', 'Rounding'),
      text: B(
        'Soms is ŉ benaderde getal genoeg. Afronding vervang ŉ getal met die naaste "ronde" getal.\n\nOm af te rond na die naaste 10, kyk na die ene: 5 of meer? Rond op. Minder as 5? Rond af. Die middelpunt tussen 340 en 350 is 345; van 345 af is dit naby 350. 347 word dus 350.',
        'Sometimes an approximate number is enough. Rounding swaps a number for the nearest "round" number.\n\nTo round to the nearest 10, look at the ones: 5 or more? Round up. Less than 5? Round down. The halfway point between 340 and 350 is 345; from 345 on it is closer to 350. So 347 becomes 350.',
      ),
      diagram: {
        svg: ROUND_LINE,
        parts: [
          { id: 'lo', x: 30, y: 190, name: B('340', '340'), info: B('Die onderste ronde getal. Getalle in die blou deel rond af hierheen.', 'The lower round number. Numbers in the blue part round down to here.') },
          { id: 'mid', x: 200, y: 190, name: B('Middelpunt 345', 'Halfway point 345'), info: B('Presies halfpad. Ons rond 345 op na 350.', 'Exactly halfway. We round 345 up to 350.') },
          { id: 'num', x: 268, y: 190, name: B('347', '347'), info: B('Dit lê in die oranje deel, naby 350, so dit rond op na 350.', 'It lies in the orange part, nearer 350, so it rounds up to 350.') },
          { id: 'hi', x: 370, y: 190, name: B('350', '350'), info: B('Die boonste ronde getal. Getalle in die oranje deel rond op hierheen.', 'The upper round number. Numbers in the orange part round up to here.') },
        ],
      },
    },
    {
      title: B('Na 100, 1 000 en 5', 'To 100, 1 000 and 5'),
      text: B(
        'Dieselfde reël werk vir groter plekke. Kyk na die syfer regs van die plek waarna jy afrond.\n\n7 468 na die naaste 100: kyk na die tiene (6): rond op, 7 500.\n2 450 na die naaste 1 000: kyk na die honderde (4): rond af, 2 000.\n\nNa die naaste 5: 84 lê tussen 80 en 85, en is nader aan 85.',
        'The same rule works for bigger places. Look at the digit to the right of the place you are rounding to.\n\n7 468 to the nearest 100: look at the tens (6): round up, 7 500.\n2 450 to the nearest 1 000: look at the hundreds (4): round down, 2 000.\n\nTo the nearest 5: 84 lies between 80 and 85, and is nearer 85.',
      ),
      pic: 'straight-ruler',
    },
    {
      title: B('Hoe naby is "ongeveer"?', 'How close is "about"?'),
      text: B(
        '"Ongeveer 4 000 skape" na die naaste 1 000 beteken: tussen 3 500 en 4 499. Rond ons tot by die naaste 100 af, is dit baie nader: 3 950 tot 4 049.\n\nWaarskuwing: rond altyd die oorspronklike getal af, nie ŉ getal wat reeds afgerond is nie. 2 449 na die naaste 100 is 2 400, nie 2 450 en dan 2 500 nie.',
        '"About 4 000 sheep" to the nearest 1 000 means: between 3 500 and 4 499. If we round to the nearest 100 it is much closer: 3 950 to 4 049.\n\nWarning: always round the original number, not one that has already been rounded. 2 449 to the nearest 100 is 2 400, not 2 450 and then 2 500.',
      ),
      pic: 'ewe',
      fun: B('Die Karoo is beroemd vir sy skaapplase. ŉ Boer wat sê "omtrent 4 000 skape", tel nie een vir een nie.', 'The Karoo is famous for its sheep farms. A farmer who says "about 4 000 sheep" does not count them one by one.'),
    },
  ],
  asks: [
    k(1, ['Watter getal is groter?', 'Which number is greater?'], S('5 431'), [S('5 413'), S('5 143'), S('5 314')], ['Die duisende en honderde is dieselfde; by die tiene is 3 > 1.', 'The thousands and hundreds are the same; at the tens 3 > 1.']),
    k(1, ['Watter stelling is waar?', 'Which statement is true?'], S('109 < 190'), [S('109 > 190'), S('109 = 190'), S('190 < 109')], ['By die tiene: 0 < 9, so 109 is kleiner.', 'At the tens: 0 < 9, so 109 is smaller.']),
    k(1, ['Rond 7 468 af na die naaste 100.', 'Round 7 468 to the nearest 100.'], S('7 500'), [S('7 400'), S('7 470'), S('8 000')], ['Die tiene-syfer is 6, wat 5 of meer is: rond op.', 'The tens digit is 6, which is 5 or more: round up.']),
    k(1, ['Watter getal lê halfpad tussen 340 en 350?', 'Which number is halfway between 340 and 350?'], S('345'), [S('344'), S('346'), S('335')], ['(340 + 350) ÷ 2 = 345.', '(340 + 350) ÷ 2 = 345.']),
    k(2, ['Rond 2 450 af na die naaste 1 000.', 'Round 2 450 to the nearest 1 000.'], S('2 000'), [S('3 000'), S('2 500'), S('2 400')], ['Die honderde-syfer is 4: rond af.', 'The hundreds digit is 4: round down.']),
    k(2, ['Rond 84 af na die naaste 5.', 'Round 84 to the nearest 5.'], S('85'), [S('80'), S('90'), S('75')], ['84 lê tussen 80 en 85, en is 1 van 85 af maar 4 van 80 af.', '84 lies between 80 and 85, and is 1 from 85 but 4 from 80.']),
    k(2, ['Orden van kleinste na grootste: 3 099, 3 909, 3 090, 3 990.', 'Order from smallest to biggest: 3 099, 3 909, 3 090, 3 990.'], S('3 090; 3 099; 3 909; 3 990'), [S('3 099; 3 090; 3 909; 3 990'), S('3 990; 3 909; 3 099; 3 090'), S('3 090; 3 909; 3 099; 3 990')], ['Vergelyk eers die honderde (0 of 9), dan die tiene en die ene.', 'Compare the hundreds first (0 or 9), then the tens and the ones.']),
    k(2, ['Rond 6 351 af na die naaste 10.', 'Round 6 351 to the nearest 10.'], S('6 350'), [S('6 360'), S('6 400'), S('6 300')], ['Die ene-syfer is 1, wat minder as 5 is: rond af.', 'The ones digit is 1, which is less than 5: round down.']),
    k(2, ['Watter getal is die kleinste?', 'Which number is the smallest?'], S('4 021'), [S('4 210'), S('4 120'), S('4 201')], ['Al vier het 4 duisende; 4 021 het 0 honderde.', 'All four have 4 thousands; 4 021 has 0 hundreds.']),
    k(2, ['Rond 975 af na die naaste 10.', 'Round 975 to the nearest 10.'], S('980'), [S('970'), S('1 000'), S('900')], ['Ene-syfer 5: rond op. 975 → 980.', 'Ones digit 5: round up. 975 → 980.']),
    k(3, ['Watter getal word 4 000 as jy afrond na die naaste 1 000?', 'Which number becomes 4 000 when rounded to the nearest 1 000?'], S('3 500'), [S('3 499'), S('4 500'), S('4 600')], ['3 500 se honderde-syfer is 5: rond op na 4 000. 4 500 en 4 600 word 5 000.', '3 500 has a hundreds digit of 5: round up to 4 000. 4 500 and 4 600 become 5 000.']),
    k(3, ['Watter vergelyking is waar?', 'Which comparison is true?'], S('8 090 > 8 009'), [S('5 678 > 5 687'), S('4 321 > 4 400'), S('1 999 > 2 000')], ['8 090 en 8 009: die tiene verskil (9 > 0).', '8 090 and 8 009: the tens differ (9 > 0).']),
    k(3, ['Rond 4 951 af na die naaste 100.', 'Round 4 951 to the nearest 100.'], S('5 000'), [S('4 900'), S('4 950'), S('5 100')], ['Die tiene-syfer is 5: rond op. 4 951 → 5 000.', 'The tens digit is 5: round up. 4 951 → 5 000.']),
    k(3, ['Rond 462 af na die naaste 5.', 'Round 462 to the nearest 5.'], S('460'), [S('465'), S('470'), S('450')], ['462 is 2 van 460 en 3 van 465 af.', '462 is 2 from 460 and 3 from 465.']),
    k(3, ['Watter getal lê halfpad tussen 6 000 en 7 000?', 'Which number is halfway between 6 000 and 7 000?'], S('6 500'), [S('6 050'), S('6 750'), S('6 100')], ['Halfpad tussen 6 en 7 duisend is 6 en ŉ half duisend.', 'Halfway between 6 and 7 thousand is six and a half thousand.']),
    k(3, ['Watter getal word 600 as jy afrond na die naaste 100?', 'Which number becomes 600 when rounded to the nearest 100?'], S('649'), [S('650'), S('549'), S('700')], ['649 se tiene-syfer is 4: rond af na 600. 650 gaan op na 700.', '649 has a tens digit of 4: round down to 600. 650 goes up to 700.']),
    k(4, ['Vier skole het 2 305, 2 350, 2 035 en 2 530 leerders. Watter skool is die tweede grootste?', 'Four schools have 2 305, 2 350, 2 035 and 2 530 learners. Which school is the second biggest?'], ['Die een met 2 350 leerders', 'The one with 2 350 learners'], [['Die een met 2 305 leerders', 'The one with 2 305 learners'], ['Die een met 2 530 leerders', 'The one with 2 530 learners'], ['Die een met 2 035 leerders', 'The one with 2 035 learners']], ['Van groot na klein: 2 530; 2 350; 2 305; 2 035.', 'From big to small: 2 530; 2 350; 2 305; 2 035.']),
    k(4, ['ŉ Boer sê hy het omtrent 4 000 skape (afgerond na die naaste 1 000). Wat is die minste skape wat hy kan hê?', 'A farmer says he has about 4 000 sheep (rounded to the nearest 1 000). What is the least number of sheep he could have?'], S('3 500'), [S('3 000'), S('3 999'), S('3 501')], ['3 500 rond op na 4 000, maar 3 499 rond af na 3 000.', '3 500 rounds up to 4 000, but 3 499 rounds down to 3 000.']),
    k(4, ['Thabo rond 2 449 af na die naaste 100: eers na 2 450 en dan na 2 500. Wat is verkeerd?', 'Thabo rounds 2 449 to the nearest 100: first to 2 450 and then to 2 500. What is wrong?'], ['Hy moet net na die tiene van die oorspronklike getal kyk: 4 tiene, so af na 2 400.', 'He must only look at the tens of the original number: 4 tens, so down to 2 400.'], [['Niks nie; 2 500 is reg.', 'Nothing; 2 500 is right.'], ['Hy moes na 2 440 afrond.', 'He should have rounded to 2 440.'], ['Die antwoord moet 2 000 wees.', 'The answer should be 2 000.']], ['Rond net een keer af, vanaf die oorspronklike getal.', 'Round only once, from the original number.']),
    k(4, ['Wat is die grootste getal wat na 7 000 afrond (na die naaste 1 000)?', 'What is the biggest number that rounds to 7 000 (to the nearest 1 000)?'], S('7 499'), [S('7 500'), S('7 999'), S('7 000')], ['7 500 rond op na 8 000; 7 499 is die laaste wat afrond.', '7 500 rounds up to 8 000; 7 499 is the last one that rounds down.']),
    k(4, ['Watter getal is die naaste aan 5 000?', 'Which number is closest to 5 000?'], S('4 950'), [S('4 899'), S('5 105'), S('5 060')], ['Die verskille: 101, 105, 50 en 60.', 'The differences: 101, 105, 50 and 60.']),
    k(5, ['ŉ Saal word vir "omtrent 500 mense" bespreek (na die naaste 100). Wat is die grootste getal mense wat daar kan wees?', 'A hall is booked for "about 500 people" (to the nearest 100). What is the greatest number of people that could be there?'], S('549'), [S('500'), S('550'), S('599')], ['550 rond op na 600. 549 is die grootste wat nog na 500 afrond.', '550 rounds up to 600. 549 is the biggest that still rounds to 500.']),
    k(5, ['ŉ 4-syfer-getal rond af na 7 000 (naaste 1 000) en na 6 900 (naaste 100). Watter getal kan dit wees?', 'A 4-digit number rounds to 7 000 (nearest 1 000) and to 6 900 (nearest 100). Which number could it be?'], S('6 872'), [S('6 950'), S('6 842'), S('7 012')], ['6 872 → 6 900 (87 tiene) en → 7 000. 6 950 → 7 000 as naaste 100; 6 842 → 6 800.', '6 872 → 6 900 (87 tens) and → 7 000. 6 950 → 7 000 to the nearest 100; 6 842 → 6 800.']),
    k(5, ['Winkel A sê "omtrent 3 000 kliënte" (naaste 1 000) en winkel B sê "omtrent 3 000" (naaste 100). Watter stelling is reg?', 'Shop A says "about 3 000 customers" (nearest 1 000) and shop B says "about 3 000" (nearest 100). Which statement is correct?'], ['A kan enigiets van 2 500 tot 3 499 hê, B net 2 950 tot 3 049.', 'A could have anything from 2 500 to 3 499, B only 2 950 to 3 049.'], [['Albei het presies 3 000 kliënte.', 'Both have exactly 3 000 customers.'], ['B het meer kliënte as A.', 'B has more customers than A.'], ['A het presies 3 000 en B kan enigiets hê.', 'A has exactly 3 000 and B could have anything.']], ['Hoe kleiner die afrondingsgrootte, hoe nouer die moontlike reeks.', 'The smaller the rounding size, the narrower the range of possible numbers.']),
  ],
};

// ───────────────────────── Unit 4: mental strategies for + and − ─────────────────────────

const JUMPS = `
<path d="M30 200H370" stroke="#333" stroke-width="3"/>
<path d="M60 192V208M300 192V208M276 192V208" stroke="#333" stroke-width="2.5"/>
<path d="M60 190Q180 60 296 186" fill="none" stroke="#2e8bd6" stroke-width="4"/><path d="M296 186l-12 -3M296 186l-4 -11" stroke="#2e8bd6" stroke-width="4"/>
<path d="M298 210Q288 250 280 214" fill="none" stroke="#d9534f" stroke-width="4"/><path d="M279 207L272 219L286 218Z" fill="#d9534f" stroke="#d9534f" stroke-width="2"/>
<circle cx="60" cy="200" r="9" fill="#ffd9b0" stroke="#333" stroke-width="2"/>
<circle cx="300" cy="200" r="9" fill="#ffe08a" stroke="#333" stroke-width="2"/>
<circle cx="276" cy="200" r="9" fill="#b9e6b3" stroke="#333" stroke-width="2"/>`;

const U4: Unit = {
  id: 'maths-mental-add-sub',
  title: B('Hoofrekene: optel en aftrek', 'Mental maths: adding and subtracting'),
  blurb: B('Leer slim kortpaaie sodat jy nie al die somme op papier hoef te doen nie.', 'Learn clever shortcuts so you need not write out every sum.'),
  pic: 'brain',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Mental Mathematics' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Mental Mathematics' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Mental Mathematics' }],
  pages: [
    {
      title: B('Rond af en vergoed', 'Round and compensate'),
      text: B(
        'Naby aan ŉ ronde getal? Gebruik die ronde getal en maak dan reg.\n\n398 + 247: 398 is 2 minder as 400. 400 + 247 = 647, maar ons het 2 te veel bygetel, so trek 2 af: 645.\n\n703 − 298: trek 300 af (403) en tel die 2 terug wat ons te veel afgetrek het: 405.',
        'Close to a round number? Use the round number and then fix it up.\n\n398 + 247: 398 is 2 less than 400. 400 + 247 = 647, but we added 2 too many, so subtract 2: 645.\n\n703 − 298: subtract 300 (403) and add back the 2 we subtracted too many: 405.',
      ),
      diagram: {
        svg: JUMPS,
        parts: [
          { id: 'a', x: 60, y: 200, name: B('Begin by 247', 'Start at 247'), info: B('Ons begin by die getal wat ons nie verander nie.', 'We start at the number we do not change.') },
          { id: 'b', x: 178, y: 118, name: B('+ 400', '+ 400'), info: B('ŉ Groot sprong van 400 (die ronde getal) na 647.', 'A big jump of 400 (the round number) to 647.') },
          { id: 'c', x: 300, y: 200, name: B('647', '647'), info: B('Te hoog: ons het 2 te veel bygetel.', 'Too high: we added 2 too many.') },
          { id: 'd', x: 289, y: 236, name: B('− 2 = 645', '− 2 = 645'), info: B('ŉ Klein sprong terug van 2 gee die antwoord: 645.', 'A small jump back of 2 gives the answer: 645.') },
        ],
      },
    },
    {
      title: B('Verwante feite', 'Related facts'),
      text: B(
        'ŉ Basiese feit help met groter getalle. As 8 + 6 = 14, dan is 80 + 60 = 140 en 800 + 600 = 1 400.\n\nAs 25 + 37 = 62, dan is 250 + 370 = 620 en 2 500 + 3 700 = 6 200. Dit werk omdat jy tiene, honderde of duisende optel, en daar is net so baie ene, tiene of honderde.',
        'A basic fact helps with bigger numbers. If 8 + 6 = 14, then 80 + 60 = 140 and 800 + 600 = 1 400.\n\nIf 25 + 37 = 62, then 250 + 370 = 620 and 2 500 + 3 700 = 6 200. It works because you are adding tens, hundreds or thousands, and there are just as many of them.',
      ),
      pic: 'link',
    },
    {
      title: B('Verdubbel en halveer', 'Double and halve'),
      text: B(
        'Om te verdubbel is om met 2 te vermenigvuldig. Dubbel 46: 40 + 40 = 80 en 6 + 6 = 12, dus 92.\n\nOm te halveer is om met 2 te deel. Helfte van 180: die helfte van 18 is 9, dus is die helfte van 180 gelyk aan 90. Twee keer verdubbel is dieselfde as × 4: 35 → 70 → 140.',
        'To double is to multiply by 2. Double 46: 40 + 40 = 80 and 6 + 6 = 12, so 92.\n\nTo halve is to divide by 2. Half of 180: half of 18 is 9, so half of 180 is 90. Doubling twice is the same as × 4: 35 → 70 → 140.',
      ),
      pic: 'two-hearts',
    },
    {
      title: B('Breek uitmekaar en kontroleer', 'Break apart and check'),
      text: B(
        'Breek getalle volgens plekwaarde uitmekaar: 450 + 380 = 400 + 300 + 50 + 80 = 700 + 130 = 830.\n\nVriendelike pare maak tien, honderd of duisend: 17 + 3 = 20, 38 + 22 = 60.\n\nKontroleer aftrekking met optelling. Mark sê 600 − 258 = 352. Kontroleer: 258 + 352 = 610, nie 600 nie. Dus is hy verkeerd; die regte antwoord is 342.',
        'Break numbers apart by place value: 450 + 380 = 400 + 300 + 50 + 80 = 700 + 130 = 830.\n\nFriendly pairs make ten, a hundred or a thousand: 17 + 3 = 20, 38 + 22 = 60.\n\nCheck subtraction with addition. Mark says 600 − 258 = 352. Check: 258 + 352 = 610, not 600. So he is wrong; the right answer is 342.',
      ),
      pic: 'check-mark-button',
      fun: B('Die somme wat jy in jou kop kan doen, is dikwels vinniger as ŉ sakrekenaar!', 'The sums you can do in your head are often quicker than a calculator!'),
    },
  ],
  asks: [
    k(1, ['Bereken 398 + 247 deur 398 na 400 af te rond.', 'Work out 398 + 247 by rounding 398 to 400.'], S('645'), [S('647'), S('655'), S('635')], ['400 + 247 = 647, minus die 2 te veel = 645.', '400 + 247 = 647, minus the 2 extra = 645.']),
    k(1, ['As 8 + 6 = 14, wat is 800 + 600?', 'If 8 + 6 = 14, what is 800 + 600?'], S('1 400'), [S('140'), S('14 000'), S('1 040')], ['8 honderde + 6 honderde = 14 honderde = 1 400.', '8 hundreds + 6 hundreds = 14 hundreds = 1 400.']),
    k(1, ['Verdubbel 46.', 'Double 46.'], S('92'), [S('82'), S('88'), S('93')], ['46 + 46 = 92.', '46 + 46 = 92.']),
    k(1, ['Wat is die helfte van 180?', 'What is half of 180?'], S('90'), [S('80'), S('9'), S('360')], ['180 ÷ 2 = 90.', '180 ÷ 2 = 90.']),
    k(2, ['Bereken 703 − 298.', 'Work out 703 − 298.'], S('405'), [S('395'), S('415'), S('403')], ['703 − 300 = 403, en dan 2 terugtel: 405.', '703 − 300 = 403, and then add 2 back: 405.']),
    k(2, ['Bereken 450 + 380.', 'Work out 450 + 380.'], S('830'), [S('730'), S('820'), S('930')], ['400 + 300 = 700 en 50 + 80 = 130; 700 + 130 = 830.', '400 + 300 = 700 and 50 + 80 = 130; 700 + 130 = 830.']),
    k(2, ['As 7 + 5 = 12, wat is 70 + 50?', 'If 7 + 5 = 12, what is 70 + 50?'], S('120'), [S('1 200'), S('12'), S('1 020')], ['7 tiene + 5 tiene = 12 tiene = 120.', '7 tens + 5 tens = 12 tens = 120.']),
    k(2, ['Bereken 56 + 38 deur 56 + 40 − 2 te doen.', 'Work out 56 + 38 by doing 56 + 40 − 2.'], S('94'), [S('96'), S('84'), S('98')], ['56 + 40 = 96, minus 2 = 94.', '56 + 40 = 96, minus 2 = 94.']),
    k(2, ['Mark sê 600 − 258 = 352. Kontroleer met optelling. Wat is die regte antwoord?', 'Mark says 600 − 258 = 352. Check with addition. What is the correct answer?'], S('342'), [S('352'), S('358'), S('458')], ['258 + 342 = 600. Met 352 kry jy 610.', '258 + 342 = 600. With 352 you get 610.']),
    k(2, ['Bereken 1 000 − 450.', 'Work out 1 000 − 450.'], S('550'), [S('650'), S('450'), S('560')], ['450 + 550 = 1 000.', '450 + 550 = 1 000.']),
    k(3, ['Bereken 999 + 487.', 'Work out 999 + 487.'], S('1 486'), [S('1 487'), S('1 386'), S('1 476')], ['1 000 + 487 = 1 487, minus 1 = 1 486.', '1 000 + 487 = 1 487, minus 1 = 1 486.']),
    k(3, ['Bereken 4 000 − 1 995.', 'Work out 4 000 − 1 995.'], S('2 005'), [S('2 995'), S('2 105'), S('2 015')], ['4 000 − 2 000 = 2 000; ons het 5 te veel afgetrek: 2 005.', '4 000 − 2 000 = 2 000; we subtracted 5 too many: 2 005.']),
    k(3, ['Verdubbel 35 en verdubbel dan weer.', 'Double 35 and then double again.'], S('140'), [S('70'), S('105'), S('130')], ['35 → 70 → 140; dit is 35 × 4.', '35 → 70 → 140; this is 35 × 4.']),
    k(3, ['Halveer 74 en tel dan 8 by.', 'Halve 74 and then add 8.'], S('45'), [S('82'), S('37'), S('49')], ['Helfte van 74 is 37; 37 + 8 = 45.', 'Half of 74 is 37; 37 + 8 = 45.']),
    k(3, ['Bereken 2 500 + 3 700.', 'Work out 2 500 + 3 700.'], S('6 200'), [S('5 200'), S('6 100'), S('6 300')], ['25 honderde + 37 honderde = 62 honderde = 6 200.', '25 hundreds + 37 hundreds = 62 hundreds = 6 200.']),
    k(3, ['Bereken 72 + 69.', 'Work out 72 + 69.'], S('141'), [S('131'), S('151'), S('142')], ['70 + 70 = 140; 72 is 2 meer en 69 is 1 minder as 70: 140 + 1 = 141.', '70 + 70 = 140; 72 is 2 more and 69 is 1 less than 70: 140 + 1 = 141.']),
    k(4, ['Sipho werk 398 + 247 so uit: 400 + 247 = 647, dus is die antwoord 647. Wat is verkeerd?', 'Sipho works out 398 + 247 like this: 400 + 247 = 647, so the answer is 647. What is wrong?'], ['Hy het 2 te veel bygetel; die antwoord is 645.', 'He added 2 too many; the answer is 645.'], [['Niks; 647 is reg.', 'Nothing; 647 is right.'], ['Hy moes 2 bytel: 649.', 'He should add 2: 649.'], ['Hy moes 400 van 247 aftrek.', 'He should subtract 400 from 247.']], ['Rond jy op, moet jy die ekstra weer aftrek.', 'If you round up, you must take the extra off again.']),
    k(4, ['Watter manier om 5 000 − 1 998 uit te werk is reg?', 'Which way of working out 5 000 − 1 998 is correct?'], ['5 000 − 2 000 = 3 000, en dan + 2 = 3 002', '5 000 − 2 000 = 3 000, and then + 2 = 3 002'], [['5 000 − 2 000 = 3 000, en dan − 2 = 2 998', '5 000 − 2 000 = 3 000, and then − 2 = 2 998'], ['5 000 − 1 000 = 4 000, en dan 4 000 + 998 = 4 998', '5 000 − 1 000 = 4 000, and then 4 000 + 998 = 4 998'], ['5 000 − 2 000 = 3 000 en dis die antwoord', '5 000 − 2 000 = 3 000 and that is the answer']], ['Jy het 2 te veel afgetrek, so gee dit terug.', 'You subtracted 2 too many, so give it back.']),
    k(4, ['ŉ Foon kos R698 en ŉ dop kos R149. Hoeveel kos hulle saam?', 'A phone costs R698 and a case costs R149. How much do they cost together?'], S('R847'), [S('R849'), S('R837'), S('R857')], ['R700 + R149 = R849, minus die R2 te veel = R847.', 'R700 + R149 = R849, minus the R2 extra = R847.']),
    k(4, ['Ek dink aan ŉ getal, verdubbel dit en tel 18 by. Die antwoord is 100. Watter getal was dit?', 'I think of a number, double it and add 18. The answer is 100. Which number was it?'], S('41'), [S('59'), S('82'), S('118')], ['Werk terug: 100 − 18 = 82, en die helfte van 82 is 41.', 'Work backwards: 100 − 18 = 82, and half of 82 is 41.']),
    k(4, ['As 25 + 37 = 62, watter stelling is waar?', 'If 25 + 37 = 62, which statement is true?'], S('2 500 + 3 700 = 6 200'), [S('250 + 37 = 620'), S('25 + 370 = 620'), S('2 500 + 370 = 6 200')], ['Albei getalle moet met dieselfde faktor groter word.', 'Both numbers must be made bigger by the same factor.']),
    k(5, ['Lunga spaar R298 in Januarie, R305 in Februarie en R297 in Maart. Hoeveel het sy altesaam?', 'Lunga saves R298 in January, R305 in February and R297 in March. How much has she saved altogether?'], S('R900'), [S('R890'), S('R905'), S('R910')], ['(300 − 2) + (300 + 5) + (300 − 3): 900 + 0 = 900.', '(300 − 2) + (300 + 5) + (300 − 3): 900 + 0 = 900.']),
    k(5, ['Watter aftrekking het dieselfde antwoord as 703 − 298?', 'Which subtraction has the same answer as 703 − 298?'], S('705 − 300'), [S('703 − 300'), S('705 − 298'), S('700 − 300')], ['As jy albei getalle met 2 verhoog, bly die verskil dieselfde: 705 − 300 = 405.', 'If you increase both numbers by 2 the difference stays the same: 705 − 300 = 405.']),
    k(5, ['Bereken 99 + 98 + 97 + 6 slim.', 'Work out 99 + 98 + 97 + 6 cleverly.'], S('300'), [S('294'), S('306'), S('290')], ['Elk is naby 100: 300 − 1 − 2 − 3 = 294, en 294 + 6 = 300.', 'Each is close to 100: 300 − 1 − 2 − 3 = 294, and 294 + 6 = 300.']),
  ],
};

// ───────────────────────── Unit 5: column addition and subtraction ─────────────────────────

const REGROUP = (() => {
  let s = '<rect x="20" y="70" width="150" height="170" rx="12" fill="#fff8e1" stroke="#333" stroke-width="2"/>';
  s += '<rect x="230" y="70" width="150" height="170" rx="12" fill="#eefbe9" stroke="#333" stroke-width="2"/>';
  for (let i = 0; i < 13; i++) s += sq(34 + (i % 5) * 26, 90 + Math.floor(i / 5) * 30, 20, '#ffc9d6');
  s += '<path d="M178 155H222" stroke="#333" stroke-width="4"/><path d="M222 155l-12 -9M222 155l-12 9" stroke="#333" stroke-width="4"/>';
  s += grid(250, 90, 20, 120, 1, 10, '#cdeecb');
  for (let i = 0; i < 3; i++) s += sq(310, 90 + i * 30, 20, '#ffc9d6');
  return s;
})();

const U5: Unit = {
  id: 'maths-column-add-sub',
  title: B('Optel en aftrek in kolomme', 'Column addition and subtraction'),
  blurb: B('Groot getalle, netjies onder mekaar, en geen sommetjie raak weg nie.', 'Big numbers, neatly lined up, and no digit goes missing.'),
  pic: 'plus',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Whole numbers: addition and subtraction' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Whole numbers: addition and subtraction' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Whole numbers: addition and subtraction' }],
  pages: [
    {
      title: B('Skryf onder mekaar', 'Line them up'),
      text: B(
        'By kolomsomme skryf jy die getalle presies onder mekaar: ene onder ene, tiene onder tiene, honderde onder honderde. As die plekke nie ooreenstem nie, tel jy die verkeerde dinge bymekaar.\n\nBegin altyd by die ene (regs) en werk na links.\n\nSkat eers die antwoord: 4 862 + 3 139 is omtrent 5 000 + 3 000 = 8 000.',
        'In column sums you write the numbers exactly under each other: ones under ones, tens under tens, hundreds under hundreds. If the places do not match, you add the wrong things together.\n\nAlways start at the ones (right) and work to the left.\n\nEstimate the answer first: 4 862 + 3 139 is about 5 000 + 3 000 = 8 000.',
      ),
      pic: 'abacus',
    },
    {
      title: B('Dra oor', 'Carrying'),
      text: B(
        'Kry jy 10 of meer in een kolom, "dra jy oor": tien ene word een tien. Dit is herverpakking.\n\n5 284 + 3 749: ene 4 + 9 = 13, skryf 3 en dra 1. Tiene 8 + 4 + 1 = 13, skryf 3 en dra 1. Honderde 2 + 7 + 1 = 10, skryf 0 en dra 1. Duisende 5 + 3 + 1 = 9. Antwoord: 9 033.',
        'If you get 10 or more in one column, you "carry": ten ones become one ten. This is regrouping.\n\n5 284 + 3 749: ones 4 + 9 = 13, write 3 and carry 1. Tens 8 + 4 + 1 = 13, write 3 and carry 1. Hundreds 2 + 7 + 1 = 10, write 0 and carry 1. Thousands 5 + 3 + 1 = 9. Answer: 9 033.',
      ),
      diagram: {
        svg: REGROUP,
        parts: [
          { id: 'pile', x: 70, y: 105, name: B('13 ene', '13 ones'), info: B('13 ene is te veel vir een kolom; maks. 9 pas daar.', '13 ones is too many for one column; at most 9 fit there.') },
          { id: 'arrow', x: 200, y: 155, name: B('Herverpak', 'Regroup'), info: B('Maak 10 ene vas as 1 tien.', 'Bundle 10 ones into 1 ten.') },
          { id: 'rod', x: 260, y: 140, name: B('1 tien oorgedra', '1 ten carried'), info: B('Dit is die klein "1" wat jy bo die tiene-kolom skryf.', 'This is the little "1" that you write above the tens column.') },
          { id: 'left', x: 320, y: 105, name: B('3 ene oor', '3 ones left'), info: B('Die 3 word onder die ene-kolom geskryf.', 'The 3 is written under the ones column.') },
        ],
      },
    },
    {
      title: B('Leen by die buurman', 'Borrowing'),
      text: B(
        'By aftrekking kan jy nie altyd die onderste syfer van die boonste aftrek nie. Dan "leen" jy: een tien word 10 ene.\n\n8 003 − 4 676: daar is nul tiene en nul honderde. Leen dus van die duisende: 8 duisende word 7 duisende en 10 honderde; dan 10 honderde word 9 honderde en 10 tiene; en so aan. Antwoord: 3 327.\n\nKontroleer met optelling: 3 327 + 4 676 = 8 003.',
        'In subtraction you cannot always take the bottom digit from the top one. Then you "borrow": one ten becomes 10 ones.\n\n8 003 − 4 676: there are no tens and no hundreds. So borrow from the thousands: 8 thousands become 7 thousands and 10 hundreds; then 10 hundreds become 9 hundreds and 10 tens; and so on. Answer: 3 327.\n\nCheck with addition: 3 327 + 4 676 = 8 003.',
      ),
      pic: 'handshake',
    },
    {
      title: B('Groter getalle en storie-somme', 'Bigger numbers and story sums'),
      text: B(
        'Dieselfde reëls werk vir 5 en 6 syfers: 56 408 + 27 695 = 84 103 en 300 000 − 148 276 = 151 724.\n\nIn storie-somme moet jy eers uitwerk watter bewerking daar skuil. ŉ Skool het 6 215 boeke, koop 1 878 by en gee dan 2 340 weg: 6 215 + 1 878 = 8 093; 8 093 − 2 340 = 5 753.',
        'The same rules work for 5 and 6 digits: 56 408 + 27 695 = 84 103 and 300 000 − 148 276 = 151 724.\n\nIn story sums you first have to work out which operation is hiding. A school has 6 215 books, buys 1 878 more and then gives away 2 340: 6 215 + 1 878 = 8 093; 8 093 − 2 340 = 5 753.',
      ),
      pic: 'books',
    },
  ],
  asks: [
    k(1, ['Bereken 5 284 + 3 749.', 'Work out 5 284 + 3 749.'], S('9 033'), [S('8 933'), S('9 023'), S('8 033')], ['Dra oor in die ene, tiene en honderde.', 'Carry in the ones, tens and hundreds.']),
    k(1, ['Bereken 8 003 − 4 676.', 'Work out 8 003 − 4 676.'], S('3 327'), [S('4 337'), S('3 427'), S('4 327')], ['Kontroleer: 3 327 + 4 676 = 8 003.', 'Check: 3 327 + 4 676 = 8 003.']),
    k(1, ['Bereken 345 + 278.', 'Work out 345 + 278.'], S('623'), [S('513'), S('523'), S('613')], ['5 + 8 = 13 (dra 1); 4 + 7 + 1 = 12 (dra 1); 3 + 2 + 1 = 6.', '5 + 8 = 13 (carry 1); 4 + 7 + 1 = 12 (carry 1); 3 + 2 + 1 = 6.']),
    k(1, ['Bereken 724 − 358.', 'Work out 724 − 358.'], S('366'), [S('434'), S('376'), S('466')], ['Leen een tien en een honderd; kontroleer: 366 + 358 = 724.', 'Borrow one ten and one hundred; check: 366 + 358 = 724.']),
    k(2, ['Bereken 56 408 + 27 695.', 'Work out 56 408 + 27 695.'], S('84 103'), [S('83 103'), S('84 013'), S('84 003')], ['8 + 5 = 13, dra 1; 0 + 9 + 1 = 10, dra 1; 4 + 6 + 1 = 11, dra 1; 6 + 7 + 1 = 14, dra 1; 5 + 2 + 1 = 8.', '8 + 5 = 13, carry 1; 0 + 9 + 1 = 10, carry 1; 4 + 6 + 1 = 11, carry 1; 6 + 7 + 1 = 14, carry 1; 5 + 2 + 1 = 8.']),
    k(2, ['Bereken 300 000 − 148 276.', 'Work out 300 000 − 148 276.'], S('151 724'), [S('152 724'), S('161 724'), S('151 824')], ['151 724 + 148 276 = 300 000.', '151 724 + 148 276 = 300 000.']),
    k(2, ['Watter is die beste skatting vir 4 862 + 3 139?', 'Which is the best estimate for 4 862 + 3 139?'], S('8 000'), [S('7 000'), S('9 000'), S('12 000')], ['4 862 ≈ 5 000 en 3 139 ≈ 3 000.', '4 862 ≈ 5 000 and 3 139 ≈ 3 000.']),
    k(2, ['6 ■ 4 + 287 = 931. Watter syfer is ■?', '6 ■ 4 + 287 = 931. Which digit is ■?'], S('4'), [S('3'), S('5'), S('7')], ['931 − 287 = 644, so ■ = 4.', '931 − 287 = 644, so ■ = 4.']),
    k(2, ['Bereken 9 000 − 2 548.', 'Work out 9 000 − 2 548.'], S('6 452'), [S('7 452'), S('6 552'), S('6 548')], ['6 452 + 2 548 = 9 000.', '6 452 + 2 548 = 9 000.']),
    k(2, ['Bereken 1 245 + 3 678 + 2 011.', 'Work out 1 245 + 3 678 + 2 011.'], S('6 934'), [S('6 834'), S('6 924'), S('5 934')], ['1 245 + 3 678 = 4 923; 4 923 + 2 011 = 6 934.', '1 245 + 3 678 = 4 923; 4 923 + 2 011 = 6 934.']),
    k(3, ['ŉ Skool het 6 215 boeke, koop 1 878 by en gee dan 2 340 weg. Hoeveel boeke het dit nou?', 'A school has 6 215 books, buys 1 878 more and then gives away 2 340. How many books does it have now?'], S('5 753'), [S('5 653'), S('6 677'), S('10 433')], ['6 215 + 1 878 = 8 093; 8 093 − 2 340 = 5 753.', '6 215 + 1 878 = 8 093; 8 093 − 2 340 = 5 753.']),
    k(3, ['Bereken 82 450 − 36 875.', 'Work out 82 450 − 36 875.'], S('45 575'), [S('46 575'), S('45 625'), S('54 575')], ['45 575 + 36 875 = 82 450.', '45 575 + 36 875 = 82 450.']),
    k(3, ['Bereken 2 468 + 5 397.', 'Work out 2 468 + 5 397.'], S('7 865'), [S('7 765'), S('7 855'), S('8 865')], ['8 + 7 = 15; 6 + 9 + 1 = 16; 4 + 3 + 1 = 8; 2 + 5 = 7.', '8 + 7 = 15; 6 + 9 + 1 = 16; 4 + 3 + 1 = 8; 2 + 5 = 7.']),
    k(3, ['Bereken 10 000 − 3 456.', 'Work out 10 000 − 3 456.'], S('6 544'), [S('7 544'), S('6 654'), S('7 654')], ['6 544 + 3 456 = 10 000.', '6 544 + 3 456 = 10 000.']),
    k(3, ['8 003 − 4 676 is omtrent 8 000 − 5 000 = 3 000. Watter antwoord is sinvol?', '8 003 − 4 676 is about 8 000 − 5 000 = 3 000. Which answer makes sense?'], S('3 327'), [S('7 327'), S('12 679'), S('13 327')], ['Die skatting is omtrent 3 000, so net 3 327 pas.', 'The estimate is about 3 000, so only 3 327 fits.']),
    k(3, ['5 ■ 2 − 186 = 346. Watter syfer is ■?', '5 ■ 2 − 186 = 346. Which digit is ■?'], S('3'), [S('4'), S('2'), S('5')], ['346 + 186 = 532, so ■ = 3.', '346 + 186 = 532, so ■ = 3.']),
    k(4, ['Ben bereken 5 284 + 3 749 en kry 9 023. Wat het hy waarskynlik vergeet?', 'Ben works out 5 284 + 3 749 and gets 9 023. What did he probably forget?'], ['Om die 1 van die ene na die tiene oor te dra', 'To carry the 1 from the ones to the tens'], [['Om die duisende bymekaar te tel', 'To add the thousands'], ['Om die getalle onder mekaar te skryf', 'To write the numbers under each other'], ['Hy het afgetrek in plaas van opgetel', 'He subtracted instead of adding']], ['Sonder daardie oordra is die tiene-som 8 + 4 = 12 in plaas van 13.', 'Without that carry the tens sum is 8 + 4 = 12 instead of 13.']),
    k(4, ['ŉ Winkel het R10 000. Dit betaal R3 456 huur en R2 799 salaris. Hoeveel is oor?', 'A shop has R10 000. It pays R3 456 rent and R2 799 salary. How much is left?'], S('R3 745'), [S('R4 745'), S('R3 755'), S('R16 255')], ['10 000 − 3 456 = 6 544; 6 544 − 2 799 = 3 745.', '10 000 − 3 456 = 6 544; 6 544 − 2 799 = 3 745.']),
    k(4, ['Twee rugbywedstryde het 12 458 en 9 876 toeskouers gelok. Hoeveel mense was dit altesaam?', 'Two rugby matches drew 12 458 and 9 876 spectators. How many people was that altogether?'], S('22 334'), [S('21 334'), S('22 224'), S('2 582')], ['12 458 + 9 876 = 22 334. (Die verskil is 2 582.)', '12 458 + 9 876 = 22 334. (The difference is 2 582.)']),
    k(4, ['Bereken 1 999 + 2 999 + 3 999.', 'Work out 1 999 + 2 999 + 3 999.'], S('8 997'), [S('9 000'), S('9 003'), S('8 987')], ['Elke getal is 1 minder as ŉ ronde duisend: 2 000 + 3 000 + 4 000 − 3 = 8 997.', 'Each number is 1 less than a round thousand: 2 000 + 3 000 + 4 000 − 3 = 8 997.']),
    k(4, ['Die som van twee getalle is 9 000. Een is 4 568. Wat is die ander?', 'The sum of two numbers is 9 000. One is 4 568. What is the other?'], S('4 432'), [S('5 432'), S('4 532'), S('4 442')], ['9 000 − 4 568 = 4 432.', '9 000 − 4 568 = 4 432.']),
    k(5, ['Die Tafelberg-kabelkar het 3 458 passasiers op Saterdag, 2 897 op Sondag en 1 902 op Maandag. Die bestuur wil 10 000 in die drie dae hê. Hoeveel kort hulle?', 'The Table Mountain cable car carried 3 458 passengers on Saturday, 2 897 on Sunday and 1 902 on Monday. Management wants 10 000 over the three days. How many are they short?'], S('1 743'), [S('2 743'), S('1 843'), S('1 753')], ['3 458 + 2 897 + 1 902 = 8 257; 10 000 − 8 257 = 1 743.', '3 458 + 2 897 + 1 902 = 8 257; 10 000 − 8 257 = 1 743.']),
    k(5, ['ŉ 4-syfer-getal plus 3 764 gee presies 10 000. Watter getal is dit?', 'A 4-digit number plus 3 764 gives exactly 10 000. Which number is it?'], S('6 236'), [S('7 236'), S('6 246'), S('6 336')], ['10 000 − 3 764 = 6 236.', '10 000 − 3 764 = 6 236.']),
    k(5, ['Sam tel 48 295 + 37 856 bymekaar en kry 76 151. Hoe kan jy sonder volle berekening sien dat hy verkeerd is?', 'Sam adds 48 295 + 37 856 and gets 76 151. How can you tell without a full calculation that he is wrong?'], ['Omtrent 48 000 + 38 000 = 86 000, nie 76 000 nie.', 'About 48 000 + 38 000 = 86 000, not 76 000.'], [['Die som van twee 5-syfer-getalle het 6 syfers.', 'The sum of two 5-digit numbers has 6 digits.'], ['Die antwoord is onewe, maar dit moet ewe wees.', 'The answer is odd, but it should be even.'], ['Die ene-syfers 5 en 6 maak 11, wat nie op 1 eindig nie.', 'The ones digits 5 and 6 make 11, which does not end in 1.']], ['Skatting vang groot foute; die korrekte antwoord is 86 151.', 'Estimating catches big mistakes; the correct answer is 86 151.']),
  ],
};

// ───────────────────────── Unit 6: number sentences and properties ─────────────────────────

const BALANCE = (() => {
  let s = '<path d="M200 110V248" stroke="#333" stroke-width="5"/><path d="M150 262H250L225 245H175Z" fill="#cdbcf2" stroke="#333" stroke-width="2"/>';
  s += '<path d="M50 110H350" stroke="#333" stroke-width="6" stroke-linecap="round"/><circle cx="200" cy="110" r="9" fill="#ffe08a" stroke="#333" stroke-width="2"/>';
  s += '<path d="M50 110L30 196M50 110L130 196M350 110L270 196M350 110L370 196" stroke="#333" stroke-width="1.5"/>';
  s += '<path d="M30 196H130Q130 214 80 214Q30 214 30 196Z" fill="#cfe8f7" stroke="#333" stroke-width="2"/><path d="M270 196H370Q370 214 320 214Q270 214 270 196Z" fill="#cfe8f7" stroke="#333" stroke-width="2"/>';
  for (let i = 0; i < 3; i++) s += sq(37 + i * 24, 172, 22, '#a9d3ec');
  s += '<rect x="109" y="172" width="22" height="22" fill="#fff" stroke="#e8665f" stroke-width="2.5" stroke-dasharray="4 3"/>';
  for (let i = 0; i < 4; i++) s += sq(279 + i * 24, 172, 22, '#ffc48a');
  return s;
})();

const U6: Unit = {
  id: 'maths-number-sentences',
  title: B('Getallesinne en eienskappe', 'Number sentences and properties'),
  blurb: B('Die = teken is ŉ ewewig, en rekenreëls laat jou slim uitwerk.', 'The = sign is a balance, and the rules of arithmetic help you work cleverly.'),
  pic: 'balance-scale',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Number sentences' }, { grade: 4, term: 1, subject: 'Mathematics', topic: 'Properties of whole numbers' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Number sentences' }, { grade: 6, term: 1, subject: 'Mathematics', topic: 'Number sentences' }],
  pages: [
    {
      title: B('Die gelykteken as ŉ ewewig', 'The equals sign as a balance'),
      text: B(
        'ŉ Getallesin is ŉ som met ŉ gelykteken. Dit is ware as albei kante dieselfde waarde het, soos twee skaalpanne wat ewe swaar is.\n\n48 + ■ = 100 − 12. Regs is 100 − 12 = 88. Links moet ook 88 wees, so ■ = 88 − 48 = 40.\n\nJy kan ŉ ontbrekende getal vind deur te inspekteer, of deur te probeer en te verbeter, en dan kontroleer jy deur die getal in te vul.',
        'A number sentence is a sum with an equals sign. It is true when both sides have the same value, like two scale pans that weigh the same.\n\n48 + ■ = 100 − 12. On the right 100 − 12 = 88. The left must also be 88, so ■ = 88 − 48 = 40.\n\nYou can find a missing number by inspection, or by trial and improvement, and then you check by putting the number in.',
      ),
      diagram: {
        svg: BALANCE,
        parts: [
          { id: 'left', x: 60, y: 183, name: B('Linkerkant', 'Left side'), info: B('Drie bekende blokke. Die gestippelde blok is die onbekende getal.', 'Three known blocks. The dashed block is the unknown number.') },
          { id: 'unknown', x: 120, y: 183, name: B('Die onbekende', 'The unknown'), info: B('Dit moet so groot wees dat die skaal in ewewig is.', 'It must be big enough to keep the scale balanced.') },
          { id: 'right', x: 320, y: 183, name: B('Regterkant', 'Right side'), info: B('Vier blokke. Albei kante moet ewe veel weeg.', 'Four blocks. Both sides must weigh the same.') },
          { id: 'pivot', x: 200, y: 110, name: B('Gelykteken', 'Equals sign'), info: B('Die draaipunt is die = teken: dit sê albei kante is gelyk.', 'The pivot is the = sign: it says both sides are equal.') },
        ],
      },
    },
    {
      title: B('Eienskappe van getalle', 'Properties of numbers'),
      text: B(
        'Optel en vermenigvuldig mag in enige volgorde: 7 + 18 = 18 + 7 en 4 × 6 = 6 × 4. Dit heet die kommutatiewe eienskap. Dit werk NIE vir aftrek en deel nie: 45 − 17 ≠ 17 − 45.\n\nDie distributiewe eienskap: 7 × 18 = 7 × 10 + 7 × 8 = 70 + 56 = 126.\n\nSpesiale getalle: a + 0 = a en a × 1 = a.',
        'Adding and multiplying can be done in any order: 7 + 18 = 18 + 7 and 4 × 6 = 6 × 4. This is the commutative property. It does NOT work for subtraction and division: 45 − 17 ≠ 17 − 45.\n\nThe distributive property: 7 × 18 = 7 × 10 + 7 × 8 = 70 + 56 = 126.\n\nSpecial numbers: a + 0 = a and a × 1 = a.',
      ),
      pic: 'repeat-button',
    },
    {
      title: B('Hakies en volgorde van bewerkings', 'Brackets and order of operations'),
      text: B(
        'Wat is 3 + 4 × 5? Almal moet dieselfde antwoord kry, so daar is ŉ reël: eers hakies, dan × en ÷ (van links na regs), dan + en −.\n\n3 + 4 × 5 = 3 + 20 = 23.\n(3 + 4) × 5 = 7 × 5 = 35.\n20 − 12 ÷ 4 + 2 = 20 − 3 + 2 = 19.',
        'What is 3 + 4 × 5? Everybody must get the same answer, so there is a rule: brackets first, then × and ÷ (left to right), then + and −.\n\n3 + 4 × 5 = 3 + 20 = 23.\n(3 + 4) × 5 = 7 × 5 = 35.\n20 − 12 ÷ 4 + 2 = 20 − 3 + 2 = 19.',
      ),
      pic: 'input-numbers',
      fun: B('Wetenskaplike sakrekenaars volg dieselfde reël. Baie eenvoudige sakrekenaars tel egter alles van links na regs!', 'Scientific calculators follow this rule. Many very simple calculators, however, just work from left to right!'),
    },
    {
      title: B('Skryf ŉ storie as getallesin', 'Write a story as a number sentence'),
      text: B(
        'Thabo het R50. Hy koop 3 penne teen R8 elk. Hoeveel verander kry hy? Eers die koste: 3 × 8. Dan trek ons dit van R50 af.\n\n50 − 3 × 8 = 50 − 24 = 26. Hy kry R26 kleingeld.\n\nSkryf altyd eers wat jy weet, dan die sin, en kontroleer of die antwoord sinvol is.',
        'Thabo has R50. He buys 3 pens at R8 each. How much change does he get? First the cost: 3 × 8. Then we subtract it from R50.\n\n50 − 3 × 8 = 50 − 24 = 26. He gets R26 change.\n\nAlways write what you know first, then the sentence, and check that the answer makes sense.',
      ),
      pic: 'pen',
    },
  ],
  asks: [
    k(1, ['48 + ■ = 100 − 12. Watter getal is ■?', '48 + ■ = 100 − 12. Which number is ■?'], S('40'), [S('52'), S('88'), S('36')], ['100 − 12 = 88 en 88 − 48 = 40.', '100 − 12 = 88 and 88 − 48 = 40.']),
    k(1, ['Bereken 3 + 4 × 5.', 'Work out 3 + 4 × 5.'], S('23'), [S('35'), S('27'), S('12')], ['Eers 4 × 5 = 20; dan 3 + 20 = 23.', 'First 4 × 5 = 20; then 3 + 20 = 23.']),
    k(1, ['Bereken (3 + 4) × 5.', 'Work out (3 + 4) × 5.'], S('35'), [S('23'), S('27'), S('17')], ['Die hakies eerste: 7 × 5 = 35.', 'The brackets first: 7 × 5 = 35.']),
    k(1, ['Watter getallesin wys dat die volgorde nie saak maak nie?', 'Which number sentence shows that the order does not matter?'], S('7 + 18 = 18 + 7'), [S('45 − 17 = 17 − 45'), S('12 ÷ 3 = 3 ÷ 12'), S('20 − 5 = 5 − 20')], ['Net optel en vermenigvuldig is kommutatief.', 'Only addition and multiplication are commutative.']),
    k(2, ['■ × 6 = 150 − 12. Watter getal is ■?', '■ × 6 = 150 − 12. Which number is ■?'], S('23'), [S('22'), S('24'), S('25')], ['150 − 12 = 138; 138 ÷ 6 = 23.', '150 − 12 = 138; 138 ÷ 6 = 23.']),
    k(2, ['Watter een is gelyk aan 7 × 18?', 'Which one equals 7 × 18?'], S('(7 × 10) + (7 × 8)'), [S('(7 × 10) + 8'), S('7 + 18'), S('(7 × 8) + 10')], ['18 = 10 + 8, en elke deel word met 7 vermenigvuldig.', '18 = 10 + 8, and each part is multiplied by 7.']),
    k(2, ['Bereken 20 − 12 ÷ 4 + 2.', 'Work out 20 − 12 ÷ 4 + 2.'], S('19'), [S('4'), S('15'), S('12')], ['12 ÷ 4 = 3 eerste; 20 − 3 = 17; 17 + 2 = 19.', '12 ÷ 4 = 3 first; 20 − 3 = 17; 17 + 2 = 19.']),
    k(2, ['Wat is 5 678 × 1?', 'What is 5 678 × 1?'], S('5 678'), [S('1'), S('0'), S('56 780')], ['Enige getal × 1 bly dieselfde.', 'Any number × 1 stays the same.']),
    k(2, ['■ + 27 = 60. Watter getal is ■?', '■ + 27 = 60. Which number is ■?'], S('33'), [S('87'), S('43'), S('32')], ['60 − 27 = 33.', '60 − 27 = 33.']),
    k(2, ['Watter getallesin is waar?', 'Which number sentence is true?'], S('4 × 6 = 3 × 8'), [S('5 + 7 = 3 × 5'), S('20 − 8 = 2 × 5'), S('18 ÷ 3 = 2 × 4')], ['Albei kante is 24.', 'Both sides are 24.']),
    k(3, ['Thabo het R50 en koop 3 penne teen R8 elk. Watter getallesin gee sy kleingeld?', 'Thabo has R50 and buys 3 pens at R8 each. Which number sentence gives his change?'], S('50 − 3 × 8 = 26'), [S('(50 − 3) × 8 = 376'), S('50 − 3 + 8 = 55'), S('50 + 3 × 8 = 74')], ['Eers vermenigvuldig (3 × 8 = 24), dan aftrek.', 'Multiply first (3 × 8 = 24), then subtract.']),
    k(3, ['Gebruik die distributiewe eienskap om 7 × 18 uit te werk.', 'Use the distributive property to work out 7 × 18.'], S('126'), [S('116'), S('136'), S('78')], ['7 × 10 = 70 en 7 × 8 = 56; 70 + 56 = 126.', '7 × 10 = 70 and 7 × 8 = 56; 70 + 56 = 126.']),
    k(3, ['36 + ■ = 5 × 9. Watter getal is ■?', '36 + ■ = 5 × 9. Which number is ■?'], S('9'), [S('81'), S('45'), S('11')], ['5 × 9 = 45 en 45 − 36 = 9.', '5 × 9 = 45 and 45 − 36 = 9.']),
    k(3, ['Bereken (12 + 8) ÷ 4.', 'Work out (12 + 8) ÷ 4.'], S('5'), [S('14'), S('20'), S('2')], ['12 + 8 = 20 en 20 ÷ 4 = 5.', '12 + 8 = 20 and 20 ÷ 4 = 5.']),
    k(3, ['Twee getalle vermenigvuldig tot 56 en verskil met 1. Watter twee is dit?', 'Two numbers multiply to 56 and differ by 1. Which two are they?'], ['7 en 8', '7 and 8'], [['4 en 14', '4 and 14'], ['6 en 9', '6 and 9'], ['8 en 9', '8 and 9']], ['7 × 8 = 56 en 8 − 7 = 1.', '7 × 8 = 56 and 8 − 7 = 1.']),
    k(3, ['Bereken 25 + 37 + 63 deur eers 37 en 63 bymekaar te tel.', 'Work out 25 + 37 + 63 by adding 37 and 63 first.'], S('125'), [S('115'), S('135'), S('105')], ['37 + 63 = 100 en 25 + 100 = 125.', '37 + 63 = 100 and 25 + 100 = 125.']),
    k(4, ['Lindi sê 3 + 4 × 5 = 35. Wat is verkeerd?', 'Lindi says 3 + 4 × 5 = 35. What is wrong?'], ['Sy het eers opgetel; × kom voor +, so die antwoord is 3 + 20 = 23.', 'She added first; × comes before +, so the answer is 3 + 20 = 23.'], [['Niks; jy werk altyd van links na regs.', 'Nothing; you always work from left to right.'], ['Die antwoord moet 27 wees.', 'The answer should be 27.'], ['Die antwoord moet 12 wees.', 'The answer should be 12.']], ['Sonder hakies gaan × en ÷ voor + en −.', 'Without brackets × and ÷ go before + and −.']),
    k(4, ['Watter getallesin is NIE waar nie?', 'Which number sentence is NOT true?'], S('12 ÷ 3 = 3 ÷ 12'), [S('6 × 4 = 4 × 6'), S('24 + 36 = 36 + 24'), S('8 × 1 = 8')], ['12 ÷ 3 = 4, maar 3 ÷ 12 is nie 4 nie: deling is nie kommutatief nie.', '12 ÷ 3 = 4, but 3 ÷ 12 is not 4: division is not commutative.']),
    k(4, ['4 × (■ + 3) = 40. Watter getal is ■?', '4 × (■ + 3) = 40. Which number is ■?'], S('7'), [S('10'), S('13'), S('5')], ['40 ÷ 4 = 10, en ■ + 3 = 10, so ■ = 7.', '40 ÷ 4 = 10, and ■ + 3 = 10, so ■ = 7.']),
    k(4, ['Ayanda koop 4 brode teen R14 elk en 2 melke teen R18 elk. Sy betaal R100. Hoeveel kleingeld kry sy?', 'Ayanda buys 4 loaves at R14 each and 2 milks at R18 each. She pays R100. How much change does she get?'], S('R8'), [S('R26'), S('R44'), S('R92')], ['100 − (4 × 14 + 2 × 18) = 100 − (56 + 36) = 100 − 92 = 8.', '100 − (4 × 14 + 2 × 18) = 100 − (56 + 36) = 100 − 92 = 8.']),
    k(4, ['Gebruik 12 = 10 + 2 om 25 × 12 uit te werk.', 'Use 12 = 10 + 2 to work out 25 × 12.'], S('300'), [S('250'), S('252'), S('350')], ['25 × 10 = 250 en 25 × 2 = 50; 250 + 50 = 300.', '25 × 10 = 250 and 25 × 2 = 50; 250 + 50 = 300.']),
    k(5, ['Ek dink aan ŉ getal, vermenigvuldig dit met 4 en trek 6 af. Die antwoord is 30. Watter getal was dit?', 'I think of a number, multiply it by 4 and subtract 6. The answer is 30. Which number was it?'], S('9'), [S('6'), S('8'), S('36')], ['Werk terug: 30 + 6 = 36, 36 ÷ 4 = 9. Kontroleer: 4 × 9 − 6 = 30.', 'Work backwards: 30 + 6 = 36, 36 ÷ 4 = 9. Check: 4 × 9 − 6 = 30.']),
    k(5, ['Watter stelling is waar?', 'Which statement is true?'], ['(60 ÷ 6) ÷ 2 = 5 maar 60 ÷ (6 ÷ 2) = 20, so hakies maak saak by deling.', '(60 ÷ 6) ÷ 2 = 5 but 60 ÷ (6 ÷ 2) = 20, so brackets matter in division.'], [['(60 ÷ 6) ÷ 2 en 60 ÷ (6 ÷ 2) is altyd gelyk.', '(60 ÷ 6) ÷ 2 and 60 ÷ (6 ÷ 2) are always equal.'], ['(60 ÷ 6) ÷ 2 = 20 en 60 ÷ (6 ÷ 2) = 5.', '(60 ÷ 6) ÷ 2 = 20 and 60 ÷ (6 ÷ 2) = 5.'], ['Hakies maak nooit ŉ verskil nie.', 'Brackets never make a difference.']], ['Die assosiatiewe eienskap geld net vir + en ×, nie vir ÷ nie.', 'The associative property holds only for + and ×, not for ÷.']),
    k(5, ['2 × ■ + 6 = 30 − 4. Watter getal is ■?', '2 × ■ + 6 = 30 − 4. Which number is ■?'], S('10'), [S('20'), S('13'), S('7')], ['Regs is 26. 26 − 6 = 20 en 20 ÷ 2 = 10.', 'The right side is 26. 26 − 6 = 20 and 20 ÷ 2 = 10.']),
  ],
};

// ───────────────────────── Unit 7: multiplication facts and multiplying by tens ─────────────────────────

const ARRAY87 = (() => {
  let s = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) s += sq(88 + c * 28, 38 + r * 28, 28, r < 5 ? '#cfe8f7' : '#ffd9b0');
  s += '<path d="M80 178H322" stroke="#d9534f" stroke-width="4" stroke-dasharray="8 5"/>';
  return s;
})();

const U7: Unit = {
  id: 'maths-multiplication-facts',
  title: B('Maal-feite en maal 10, 100, 1 000', 'Multiplication facts and × 10, × 100, × 1 000'),
  blurb: B('Een tafel-feit is ŉ sleutel wat honderde ander somme oopsluit.', 'One times-table fact is a key that unlocks hundreds of other sums.'),
  pic: 'multiply',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Mental Mathematics' }, { grade: 4, term: 1, subject: 'Mathematics', topic: 'Whole numbers: multiplication' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Whole numbers: multiplication' }],
  pages: [
    {
      title: B('Tafels as skikkings', 'Tables as arrays'),
      text: B(
        'ŉ Skikking is rye en kolomme. 8 kolomme en 7 rye gee 8 × 7 = 56 blokkies.\n\nOm ŉ moeilike feit te onthou, kan jy die skikking in twee kleiner dele opsny: 8 × 7 = 8 × 5 + 8 × 2 = 40 + 16 = 56.\n\nTafels tot 12 × 12 is die basis van byna alle rekenwerk, ook met groot getalle.',
        'An array is rows and columns. 8 columns and 7 rows give 8 × 7 = 56 blocks.\n\nTo remember a hard fact you can cut the array into two smaller parts: 8 × 7 = 8 × 5 + 8 × 2 = 40 + 16 = 56.\n\nTables up to 12 × 12 are the base of almost all arithmetic, even with big numbers.',
      ),
      diagram: {
        svg: ARRAY87,
        parts: [
          { id: 'top', x: 200, y: 108, name: B('8 × 5 = 40', '8 × 5 = 40'), info: B('Die boonste 5 rye: maklik, want die 5-tafel ken jy.', 'The top 5 rows: easy, because you know your 5 times table.') },
          { id: 'bottom', x: 200, y: 206, name: B('8 × 2 = 16', '8 × 2 = 16'), info: B('Die onderste 2 rye: 8 verdubbel.', 'The bottom 2 rows: 8 doubled.') },
          { id: 'line', x: 322, y: 178, name: B('Die snylyn', 'The cutting line'), info: B('Hier splits ons 7 rye in 5 + 2.', 'Here we split 7 rows into 5 + 2.') },
          { id: 'all', x: 100, y: 52, name: B('Alles saam: 56', 'All together: 56'), info: B('40 + 16 = 56, dieselfde as 8 × 7.', '40 + 16 = 56, the same as 8 × 7.') },
        ],
      },
    },
    {
      title: B('Maal met 10, 100 en 1 000', 'Times 10, 100 and 1 000'),
      text: B(
        'Wanneer jy met 10 vermenigvuldig, skuif elke syfer een plek na links en die ene-plek kry ŉ 0. 700 × 10 = 7 000. Met 100 skuif jy twee plekke.\n\nDeling met 10, 100 of 1 000 doen die teenoorgestelde: 3 400 ÷ 100 = 34; 450 ÷ 10 = 45.\n\nDit is nie "ŉ nul aanhang" nie; elke syfer word tien keer meer werd.',
        'When you multiply by 10, each digit moves one place to the left and the ones place gets a 0. 700 × 10 = 7 000. With 100 you move two places.\n\nDividing by 10, 100 or 1 000 does the opposite: 3 400 ÷ 100 = 34; 450 ÷ 10 = 45.\n\nIt is not "adding a zero"; each digit becomes ten times as valuable.',
      ),
      pic: 'left-right-arrow',
    },
    {
      title: B('Tiene-feite uit tafel-feite', 'Tens facts from table facts'),
      text: B(
        'As jy 8 × 7 = 56 ken, ken jy ook 80 × 7 = 560, 80 × 70 = 5 600 en 800 × 70 = 56 000. Tel net die nulle: eers vermenigvuldig jy die basiese getalle (8 × 7), dan voeg jy altesaam soveel nulle by as wat daar in albei getalle is.\n\nDit werk ook omgekeerd: 5 600 ÷ 70 = 80, want 56 ÷ 7 = 8 en daar is een nul oor.',
        'If you know 8 × 7 = 56, you also know 80 × 7 = 560, 80 × 70 = 5 600 and 800 × 70 = 56 000. Just count the zeros: first multiply the basic numbers (8 × 7), then add as many zeros in total as there are in both numbers.\n\nIt works backwards too: 5 600 ÷ 70 = 80, because 56 ÷ 7 = 8 and one zero is left.',
      ),
      pic: 'keycap-10',
      fun: B('ŉ Dosyn dosyne, 12 × 12 = 144, het ŉ eie ou naam: ŉ "gros".', 'A dozen dozens, 12 × 12 = 144, has its own old name: a "gross".'),
    },
    {
      title: B('Verdubbel vir die 4- en 8-tafel', 'Doubling for the 4 and 8 tables'),
      text: B(
        'Die 4-tafel is die 2-tafel verdubbel; die 8-tafel is die 4-tafel verdubbel. Vir 7 × 8: 7 × 2 = 14, 7 × 4 = 28, 7 × 8 = 56.\n\nVir 12 × 9: 12 × 10 = 120, minus 12 = 108.\n\nIn stories: ŉ krat hou 12 bottels, ŉ winkel verkoop 50 krate: 12 × 50 = 600 bottels (12 × 5 = 60, dan een nul).',
        'The 4 table is the 2 table doubled; the 8 table is the 4 table doubled. For 7 × 8: 7 × 2 = 14, 7 × 4 = 28, 7 × 8 = 56.\n\nFor 12 × 9: 12 × 10 = 120, minus 12 = 108.\n\nIn stories: a crate holds 12 bottles, a shop sells 50 crates: 12 × 50 = 600 bottles (12 × 5 = 60, then one zero).',
      ),
      pic: 'two-hearts',
    },
  ],
  asks: [
    k(1, ['Bereken 8 × 70.', 'Work out 8 × 70.'], S('560'), [S('56'), S('5 600'), S('78')], ['8 × 7 = 56, en een nul daarna.', '8 × 7 = 56, and then one zero.']),
    k(1, ['Bereken 60 × 40.', 'Work out 60 × 40.'], S('2 400'), [S('240'), S('24 000'), S('100')], ['6 × 4 = 24 en twee nulle daarna.', '6 × 4 = 24 and then two zeros.']),
    k(1, ['Bereken 12 × 9.', 'Work out 12 × 9.'], S('108'), [S('98'), S('118'), S('21')], ['12 × 10 = 120 en dan 12 af: 108.', '12 × 10 = 120 and then take off 12: 108.']),
    k(1, ['Bereken 3 400 ÷ 100.', 'Work out 3 400 ÷ 100.'], S('34'), [S('340'), S('304'), S('3 300')], ['Twee plekke na regs: 34.', 'Two places to the right: 34.']),
    k(2, ['As 6 × 7 = 42, wat is 600 × 70?', 'If 6 × 7 = 42, what is 600 × 70?'], S('42 000'), [S('4 200'), S('420 000'), S('420')], ['42 met drie nulle (twee van 600 en een van 70).', '42 with three zeros (two from 600 and one from 70).']),
    k(2, ['■ × 25 = 1 000. Watter getal is ■?', '■ × 25 = 1 000. Which number is ■?'], S('40'), [S('4'), S('400'), S('125')], ['4 × 25 = 100, so 40 × 25 = 1 000.', '4 × 25 = 100, so 40 × 25 = 1 000.']),
    k(2, ['ŉ Krat hou 12 bottels. ŉ Winkel verkoop 50 krate. Hoeveel bottels is dit?', 'A crate holds 12 bottles. A shop sells 50 crates. How many bottles is that?'], S('600'), [S('62'), S('60'), S('6 000')], ['12 × 5 = 60, en dan een nul: 600.', '12 × 5 = 60, and then one zero: 600.']),
    k(2, ['Gebruik 8 × 5 + 8 × 2 om 8 × 7 te bereken.', 'Use 8 × 5 + 8 × 2 to work out 8 × 7.'], S('56'), [S('46'), S('54'), S('560')], ['40 + 16 = 56.', '40 + 16 = 56.']),
    k(2, ['Bereken 450 ÷ 10.', 'Work out 450 ÷ 10.'], S('45'), [S('4 500'), S('405'), S('440')], ['Een plek na regs.', 'One place to the right.']),
    k(2, ['Bereken 700 × 10.', 'Work out 700 × 10.'], S('7 000'), [S('70'), S('70 000'), S('710')], ['Elke syfer skuif een plek na links.', 'Each digit moves one place to the left.']),
    k(3, ['Bereken 80 × 70.', 'Work out 80 × 70.'], S('5 600'), [S('560'), S('56 000'), S('150')], ['8 × 7 = 56 en twee nulle.', '8 × 7 = 56 and two zeros.']),
    k(3, ['Bereken 12 × 12.', 'Work out 12 × 12.'], S('144'), [S('124'), S('154'), S('24')], ['12 × 10 = 120 en 12 × 2 = 24; 120 + 24 = 144.', '12 × 10 = 120 and 12 × 2 = 24; 120 + 24 = 144.']),
    k(3, ['Gebruik verdubbeling om 7 × 8 uit te werk (7 → 14 → 28 → ?).', 'Use doubling to work out 7 × 8 (7 → 14 → 28 → ?).'], S('56'), [S('42'), S('49'), S('64')], ['Drie keer verdubbel is × 8: 28 × 2 = 56.', 'Doubling three times is × 8: 28 × 2 = 56.']),
    k(3, ['3 × ■ = 2 700. Watter getal is ■?', '3 × ■ = 2 700. Which number is ■?'], S('900'), [S('90'), S('9 000'), S('270')], ['27 honderde ÷ 3 = 9 honderde.', '27 hundreds ÷ 3 = 9 hundreds.']),
    k(3, ['Bereken 5 600 ÷ 70.', 'Work out 5 600 ÷ 70.'], S('80'), [S('8'), S('800'), S('560')], ['56 ÷ 7 = 8, en een nul oor: 80.', '56 ÷ 7 = 8, and one zero is left: 80.']),
    k(3, ['Bereken 9 × 600.', 'Work out 9 × 600.'], S('5 400'), [S('540'), S('54 000'), S('4 500')], ['9 × 6 = 54 en twee nulle.', '9 × 6 = 54 and two zeros.']),
    k(4, ['Sipho sê 40 × 50 = 200. Wat is die regte antwoord en sy fout?', 'Sipho says 40 × 50 = 200. What is the correct answer and what was his mistake?'], ['2 000; hy het 4 × 5 = 20 reg gehad, maar twee nulle vergeet.', '2 000; he had 4 × 5 = 20 right, but forgot two zeros.'], [['200 is reg.', '200 is right.'], ['20 000; daar moet drie nulle wees.', '20 000; there must be three zeros.'], ['90; jy moet optel, nie maal nie.', '90; you must add, not multiply.']], ['Albei getalle het ŉ nul, so daar is twee nulle by 20.', 'Both numbers have a zero, so two zeros go after 20.']),
    k(4, ['ŉ Saal het 40 rye van 30 stoele. Daar word 100 stoele uitgehaal. Hoeveel stoele bly oor?', 'A hall has 40 rows of 30 chairs. 100 chairs are taken out. How many chairs are left?'], S('1 100'), [S('1 000'), S('1 200'), S('1 300')], ['40 × 30 = 1 200; 1 200 − 100 = 1 100.', '40 × 30 = 1 200; 1 200 − 100 = 1 100.']),
    k(4, ['Watter een is NIE gelyk aan 4 200 nie?', 'Which one is NOT equal to 4 200?'], S('6 × 70'), [S('6 × 700'), S('60 × 70'), S('600 × 7')], ['6 × 70 = 420. Die ander drie is almal 4 200.', '6 × 70 = 420. The other three are all 4 200.']),
    k(4, ['Bereken 36 000 ÷ 90.', 'Work out 36 000 ÷ 90.'], S('400'), [S('40'), S('4 000'), S('4')], ['36 ÷ 9 = 4; 36 000 het 3 nulle, 90 het 1, so 2 nulle bly oor.', '36 ÷ 9 = 4; 36 000 has 3 zeros, 90 has 1, so 2 zeros are left.']),
    k(4, ['Dink 25 = 100 ÷ 4. Wat is 12 × 25?', 'Think of 25 as 100 ÷ 4. What is 12 × 25?'], S('300'), [S('1 200'), S('30'), S('3 000')], ['12 × 100 = 1 200; 1 200 ÷ 4 = 300.', '12 × 100 = 1 200; 1 200 ÷ 4 = 300.']),
    k(5, ['ŉ Spaza-winkel verkoop 20 pakkies skyfies per dag vir 30 dae teen R5 elk. Hoeveel geld is dit?', 'A spaza shop sells 20 packets of chips a day for 30 days at R5 each. How much money is that?'], S('R3 000'), [S('R300'), S('R600'), S('R30 000')], ['20 × 30 = 600 pakkies; 600 × 5 = R3 000.', '20 × 30 = 600 packets; 600 × 5 = R3 000.']),
    k(5, ['■ × 40 = 2 000. Watter getal is ■?', '■ × 40 = 2 000. Which number is ■?'], S('50'), [S('5'), S('500'), S('80')], ['2 000 ÷ 40 = 200 ÷ 4 = 50.', '2 000 ÷ 40 = 200 ÷ 4 = 50.']),
    k(5, ['Vergelyk 40 × 90 en 400 × 9. Watter stelling is reg?', 'Compare 40 × 90 and 400 × 9. Which statement is correct?'], ['Hulle is gelyk: albei is 3 600.', 'They are equal: both are 3 600.'], [['40 × 90 is groter, want 90 > 9.', '40 × 90 is bigger, because 90 > 9.'], ['400 × 9 is groter, want 400 > 90.', '400 × 9 is bigger, because 400 > 90.'], ['Jy kan nie sonder ŉ sakrekenaar sê nie.', 'You cannot tell without a calculator.']], ['Albei is 36 met twee nulle, want 4 × 9 = 36.', 'Both are 36 with two zeros, because 4 × 9 = 36.']),
  ],
};

// ───────────────────────── Unit 8: multiplying by 2-digit numbers ─────────────────────────

const AREA34 = (() => {
  const x0 = 100, y0 = 40, k = 6.5;
  const w1 = 20 * k, w2 = 6 * k, h1 = 30 * k, h2 = 4 * k;
  const r = (x: number, y: number, w: number, h: number, c: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#333" stroke-width="2"/>`;
  return r(x0, y0, w1, h1, '#cfe8f7') + r(x0 + w1, y0, w2, h1, '#ffd9b0') + r(x0, y0 + h1, w1, h2, '#cdeecb') + r(x0 + w1, y0 + h1, w2, h2, '#f6c8e0');
})();

const U8: Unit = {
  id: 'maths-multiply-2-digit',
  title: B('Vermenigvuldig met 2-syfer-getalle', 'Multiplying by 2-digit numbers'),
  blurb: B('Sny ŉ groot som in stukke wat jy kan hanteer.', 'Cut a big sum into pieces you can handle.'),
  pic: 'brick',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 2, subject: 'Mathematics', topic: 'Whole numbers: multiplication' }, { grade: 4, term: 3, subject: 'Mathematics', topic: 'Whole numbers: multiplication' }, { grade: 5, term: 1, subject: 'Mathematics', topic: 'Whole numbers: multiplication' }],
  pages: [
    {
      title: B('Breek die vermenigvuldiger op', 'Break up the multiplier'),
      text: B(
        'Hoe werk jy 34 × 26 uit? Breek die 26 op in 20 en 6.\n\n34 × 20 = 680 (34 × 2 = 68, dan × 10)\n34 × 6 = 204\n680 + 204 = 884.\n\nDie tweede getal word verdeel; elke deel word met die eerste getal vermenigvuldig, en die antwoorde word opgetel.',
        'How do you work out 34 × 26? Break the 26 into 20 and 6.\n\n34 × 20 = 680 (34 × 2 = 68, then × 10)\n34 × 6 = 204\n680 + 204 = 884.\n\nThe second number is split; each part is multiplied by the first number, and the answers are added.',
      ),
      pic: 'scissors',
    },
    {
      title: B('Die oppervlakte-model', 'The area model'),
      text: B(
        'Teken ŉ reghoek met sy en lengte 34 en 26. Sny dit in vier blokke deur 34 = 30 + 4 en 26 = 20 + 6 te gebruik.\n\n30 × 20 = 600; 30 × 6 = 180; 4 × 20 = 80; 4 × 6 = 24.\n\nTel die vier blokke op: 600 + 180 + 80 + 24 = 884. Dis dieselfde antwoord, maar jy sien nou waar elke deel vandaan kom.',
        'Draw a rectangle with sides 34 and 26. Cut it into four blocks using 34 = 30 + 4 and 26 = 20 + 6.\n\n30 × 20 = 600; 30 × 6 = 180; 4 × 20 = 80; 4 × 6 = 24.\n\nAdd the four blocks: 600 + 180 + 80 + 24 = 884. It is the same answer, but now you can see where every part comes from.',
      ),
      diagram: {
        svg: AREA34,
        parts: [
          { id: 'a', x: 165, y: 137, name: B('30 × 20 = 600', '30 × 20 = 600'), info: B('Die grootste blok: 30 rye van 20.', 'The biggest block: 30 rows of 20.') },
          { id: 'b', x: 250, y: 137, name: B('30 × 6 = 180', '30 × 6 = 180'), info: B('Die smal blok regs: 30 rye van 6.', 'The narrow block on the right: 30 rows of 6.') },
          { id: 'c', x: 165, y: 248, name: B('4 × 20 = 80', '4 × 20 = 80'), info: B('Die dun strook onder: 4 rye van 20.', 'The thin strip below: 4 rows of 20.') },
          { id: 'd', x: 250, y: 248, name: B('4 × 6 = 24', '4 × 6 = 24'), info: B('Die kleinste blok: 4 rye van 6.', 'The smallest block: 4 rows of 6.') },
        ],
      },
    },
    {
      title: B('Skat eers', 'Estimate first'),
      text: B(
        'Voor jy rekenaar, skat die antwoord: rond albei getalle af. 49 × 51 is omtrent 50 × 50 = 2 500. As jou antwoord naby 2 500 is, is jy waarskynlik reg. As dit 250 of 25 000 is, het jy iewers ŉ nul verloor of bygevoeg.\n\n48 potlode in ŉ boks, 25 bokse: 48 × 25 = 1 200. (50 × 25 = 1 250, so dit is net minder.)',
        'Before you calculate, estimate the answer: round both numbers. 49 × 51 is about 50 × 50 = 2 500. If your answer is near 2 500 you are probably right. If it is 250 or 25 000 you lost or added a zero somewhere.\n\n48 pencils in a box, 25 boxes: 48 × 25 = 1 200. (50 × 25 = 1 250, so it is just a bit less.)',
      ),
      pic: 'pencil',
    },
    {
      title: B('Kolomme en kortpaaie', 'Columns and shortcuts'),
      text: B(
        'In kolomme skryf jy 34 × 26 so: eers 34 × 6 = 204, dan 34 × 20 = 680 (skuif een plek; nul in die ene-plek), en tel op: 884.\n\nKortpaaie: 99 × 12 = 100 × 12 − 12 = 1 188. 25 × 16 = 100 × 4 = 400. 15 × 24 = 10 × 24 + 5 × 24 = 240 + 120 = 360.\n\nBy ŉ foutkontrole: as jy ŉ plek-nul vergeet, is daardie deelantwoord tien keer te klein (68 in plaas van 680).',
        'In columns you write 34 × 26 like this: first 34 × 6 = 204, then 34 × 20 = 680 (shift one place; a zero in the ones place), and add: 884.\n\nShortcuts: 99 × 12 = 100 × 12 − 12 = 1 188. 25 × 16 = 100 × 4 = 400. 15 × 24 = 10 × 24 + 5 × 24 = 240 + 120 = 360.\n\nWhen checking for mistakes: if you forget the place-holder zero, that partial answer is ten times too small (68 instead of 680).',
      ),
      pic: 'abacus',
    },
  ],
  asks: [
    k(1, ['Bereken 34 × 26.', 'Work out 34 × 26.'], S('884'), [S('874'), S('784'), S('272')], ['34 × 20 = 680 en 34 × 6 = 204; 680 + 204 = 884.', '34 × 20 = 680 and 34 × 6 = 204; 680 + 204 = 884.']),
    k(1, ['Bereken 73 × 12.', 'Work out 73 × 12.'], S('876'), [S('786'), S('866'), S('219')], ['73 × 10 = 730 en 73 × 2 = 146; 730 + 146 = 876.', '73 × 10 = 730 and 73 × 2 = 146; 730 + 146 = 876.']),
    k(1, ['Bereken 58 × 15.', 'Work out 58 × 15.'], S('870'), [S('780'), S('860'), S('1 160')], ['58 × 10 = 580 en 58 × 5 = 290; 580 + 290 = 870.', '58 × 10 = 580 and 58 × 5 = 290; 580 + 290 = 870.']),
    k(1, ['Bereken 34 × 20.', 'Work out 34 × 20.'], S('680'), [S('68'), S('6 800'), S('600')], ['34 × 2 = 68, en dan × 10.', '34 × 2 = 68, and then × 10.']),
    k(2, ['Watter is die beste skatting vir 49 × 51?', 'Which is the best estimate for 49 × 51?'], S('2 500'), [S('250'), S('25 000'), S('100')], ['50 × 50 = 2 500.', '50 × 50 = 2 500.']),
    k(2, ['ŉ Boks hou 48 potlode. ŉ Onderwyser bestel 25 bokse. Hoeveel potlode?', 'A box holds 48 pencils. A teacher orders 25 boxes. How many pencils?'], S('1 200'), [S('120'), S('960'), S('1 000')], ['48 × 25 = 1 200 (48 × 100 ÷ 4).', '48 × 25 = 1 200 (48 × 100 ÷ 4).']),
    k(2, ['Bereken 46 × 30.', 'Work out 46 × 30.'], S('1 380'), [S('138'), S('13 800'), S('1 280')], ['46 × 3 = 138, en dan × 10.', '46 × 3 = 138, and then × 10.']),
    k(2, ['Bereken 25 × 16.', 'Work out 25 × 16.'], S('400'), [S('40'), S('4 000'), S('350')], ['4 × 25 = 100, so 16 × 25 = 4 × 100 = 400.', '4 × 25 = 100, so 16 × 25 = 4 × 100 = 400.']),
    k(2, ['Bereken 18 × 14.', 'Work out 18 × 14.'], S('252'), [S('242'), S('262'), S('72')], ['18 × 10 = 180 en 18 × 4 = 72; 180 + 72 = 252.', '18 × 10 = 180 and 18 × 4 = 72; 180 + 72 = 252.']),
    k(2, ['Bereken 99 × 12 deur 100 × 12 − 12 te doen.', 'Work out 99 × 12 by doing 100 × 12 − 12.'], S('1 188'), [S('1 288'), S('1 198'), S('1 088')], ['1 200 − 12 = 1 188.', '1 200 − 12 = 1 188.']),
    k(3, ['Bereken 37 × 25.', 'Work out 37 × 25.'], S('925'), [S('825'), S('935'), S('740')], ['37 × 100 = 3 700; 3 700 ÷ 4 = 925.', '37 × 100 = 3 700; 3 700 ÷ 4 = 925.']),
    k(3, ['Bereken 62 × 45.', 'Work out 62 × 45.'], S('2 790'), [S('2 490'), S('2 780'), S('2 890')], ['62 × 40 = 2 480 en 62 × 5 = 310; 2 480 + 310 = 2 790.', '62 × 40 = 2 480 and 62 × 5 = 310; 2 480 + 310 = 2 790.']),
    k(3, ['Bereken 56 × 32.', 'Work out 56 × 32.'], S('1 792'), [S('1 692'), S('1 782'), S('1 680')], ['56 × 30 = 1 680 en 56 × 2 = 112; 1 680 + 112 = 1 792.', '56 × 30 = 1 680 and 56 × 2 = 112; 1 680 + 112 = 1 792.']),
    k(3, ['ŉ Stadion het 48 rye met 35 sitplekke elk. Hoeveel sitplekke is daar?', 'A stadium has 48 rows with 35 seats each. How many seats are there?'], S('1 680'), [S('1 580'), S('1 440'), S('1 780')], ['48 × 30 = 1 440 en 48 × 5 = 240; saam 1 680.', '48 × 30 = 1 440 and 48 × 5 = 240; together 1 680.']),
    k(3, ['In die oppervlakte-model vir 34 × 26 is die blokke 600, 180, 80 en 24. Wat is die totaal?', 'In the area model for 34 × 26 the blocks are 600, 180, 80 and 24. What is the total?'], S('884'), [S('784'), S('864'), S('874')], ['600 + 180 + 80 + 24 = 884.', '600 + 180 + 80 + 24 = 884.']),
    k(3, ['Bereken 15 × 24.', 'Work out 15 × 24.'], S('360'), [S('340'), S('3 600'), S('390')], ['10 × 24 = 240 en 5 × 24 = 120; 240 + 120 = 360.', '10 × 24 = 240 and 5 × 24 = 120; 240 + 120 = 360.']),
    k(4, ['Sipho werk 34 × 26 so uit: 34 × 6 = 204, 34 × 2 = 68, 204 + 68 = 272. Wat is verkeerd?', 'Sipho works out 34 × 26 like this: 34 × 6 = 204, 34 × 2 = 68, 204 + 68 = 272. What is wrong?'], ['Hy het met 2 in plaas van 20 vermenigvuldig; 34 × 20 = 680, so die antwoord is 884.', 'He multiplied by 2 instead of 20; 34 × 20 = 680, so the answer is 884.'], [['Niks; 272 is reg.', 'Nothing; 272 is right.'], ['Hy moes 34 × 6 = 68 gehad het.', 'He should have had 34 × 6 = 68.'], ['Hy moes 68 van 204 aftrek.', 'He should have subtracted 68 from 204.']], ['Die 2 in 26 beteken 2 tiene, dus 20.', 'The 2 in 26 means 2 tens, so 20.']),
    k(4, ['Watter is die beste skatting vir 38 × 52?', 'Which is the best estimate for 38 × 52?'], S('2 000'), [S('200'), S('1 500'), S('20 000')], ['40 × 50 = 2 000.', '40 × 50 = 2 000.']),
    k(4, ['ŉ Skool het 900 leerders. 18 busse neem elk 45 leerders. Hoeveel leerders kan nie ry nie?', 'A school has 900 learners. 18 buses each take 45 learners. How many learners cannot go?'], S('90'), [S('80'), S('100'), S('810')], ['18 × 45 = 810; 900 − 810 = 90.', '18 × 45 = 810; 900 − 810 = 90.']),
    k(4, ['Watter produk is groter, 24 × 35 of 25 × 34?', 'Which product is bigger, 24 × 35 or 25 × 34?'], ['25 × 34 (850) is groter as 24 × 35 (840).', '25 × 34 (850) is bigger than 24 × 35 (840).'], [['24 × 35 is groter.', '24 × 35 is bigger.'], ['Hulle is gelyk.', 'They are equal.'], ['Jy kan dit nie sonder ŉ sakrekenaar sê nie.', 'You cannot tell without a calculator.']], ['24 × 35 = 840 en 25 × 34 = 850.', '24 × 35 = 840 and 25 × 34 = 850.']),
    k(4, ['ŉ Bakker maak 36 brode per uur, 8 uur per dag, 25 dae. Hoeveel brode?', 'A baker makes 36 loaves an hour, 8 hours a day, for 25 days. How many loaves?'], S('7 200'), [S('720'), S('7 000'), S('2 880')], ['36 × 8 = 288; 288 × 25 = 7 200.', '36 × 8 = 288; 288 × 25 = 7 200.']),
    k(5, ['Watter metode gee NIE 34 × 26 nie?', 'Which method does NOT give 34 × 26?'], S('(34 × 20) + 6'), [S('(30 × 26) + (4 × 26)'), S('(34 × 25) + 34'), S('(34 × 30) − (34 × 4)')], ['Die 6 moet ook met 34 vermenigvuldig word. Die ander drie gee almal 884.', 'The 6 must also be multiplied by 34. The other three all give 884.']),
    k(5, ['■ × 18 = 810. Watter getal is ■?', '■ × 18 = 810. Which number is ■?'], S('45'), [S('54'), S('42'), S('48')], ['18 × 45 = 810. (18 × 40 = 720 en 18 × 5 = 90.)', '18 × 45 = 810. (18 × 40 = 720 and 18 × 5 = 90.)']),
    k(5, ['Wat is die grootste moontlike produk van twee 2-syfer-getalle?', 'What is the biggest possible product of two 2-digit numbers?'], S('9 801'), [S('9 999'), S('9 900'), S('9 081')], ['99 × 99 = 100 × 99 − 99 = 9 900 − 99 = 9 801.', '99 × 99 = 100 × 99 − 99 = 9 900 − 99 = 9 801.']),
  ],
};

// ───────────────────────── Unit 9: division and remainders ─────────────────────────

const SHARE17 = (() => {
  let s = '';
  const xs = [58, 129, 200, 271, 342];
  for (const x of xs) {
    s += `<circle cx="${x}" cy="105" r="33" fill="#fff8e1" stroke="#333" stroke-width="2.5"/>`;
    for (let i = 0; i < 3; i++) s += `<circle cx="${x - 14 + i * 14}" cy="${i === 1 ? 92 : 112}" r="7" fill="#e8665f" stroke="#333" stroke-width="1.5"/>`;
  }
  s += '<rect x="145" y="190" width="110" height="60" rx="12" fill="#fff" stroke="#d9534f" stroke-width="3" stroke-dasharray="7 5"/>';
  s += '<circle cx="175" cy="220" r="9" fill="#ffb38a" stroke="#333" stroke-width="2"/><circle cx="225" cy="220" r="9" fill="#ffb38a" stroke="#333" stroke-width="2"/>';
  return s;
})();

const U9: Unit = {
  id: 'maths-division-remainders',
  title: B('Deling en reste', 'Division and remainders'),
  blurb: B('Wat doen jy met wat oorbly? Dit hang af van die storie.', 'What do you do with what is left over? It depends on the story.'),
  pic: 'cookie',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Whole numbers: division' }, { grade: 4, term: 2, subject: 'Mathematics', topic: 'Whole numbers: division' }, { grade: 4, term: 3, subject: 'Mathematics', topic: 'Whole numbers: division' }],
  pages: [
    {
      title: B('Verdeel en groepeer', 'Sharing and grouping'),
      text: B(
        'Deling het twee gesigte. Verdeel: 17 lekkers eweredig onder 5 kinders. Groepeer: 17 lekkers in sakkies van 5.\n\nIn albei gevalle skryf ons 17 ÷ 5 = 3, rest 2. Elke kind kry 3, en 2 lekkers bly oor. Die rest is wat oorbly nadat jy soveel as moontlik eweredig verdeel het.',
        'Division has two faces. Sharing: 17 sweets shared equally among 5 children. Grouping: 17 sweets put in bags of 5.\n\nIn both cases we write 17 ÷ 5 = 3, remainder 2. Each child gets 3, and 2 sweets are left over. The remainder is what is left after you have shared out as many equal amounts as possible.',
      ),
      diagram: {
        svg: SHARE17,
        parts: [
          { id: 'plate', x: 58, y: 105, name: B('Een bord', 'One plate'), info: B('Elke bord (kind) kry ewe veel: 3.', 'Each plate (child) gets the same amount: 3.') },
          { id: 'counters', x: 200, y: 92, name: B('3 op elke bord', '3 on every plate'), info: B('5 borde × 3 = 15 lekkers is verdeel.', '5 plates × 3 = 15 sweets have been shared out.') },
          { id: 'five', x: 342, y: 105, name: B('5 borde', '5 plates'), info: B('5 kinders: 17 ÷ 5 beteken 17 lekkers onder 5 verdeel.', '5 children: 17 ÷ 5 means 17 sweets shared among 5.') },
          { id: 'rest', x: 200, y: 220, name: B('Die rest: 2', 'The remainder: 2'), info: B('2 oor; dis te min om nog ŉ lekker aan elke bord te gee. 15 + 2 = 17.', '2 left; too few to give every plate another. 15 + 2 = 17.') },
        ],
      },
    },
    {
      title: B('Deling met groot stukke', 'Dividing in big chunks'),
      text: B(
        'Om 725 ÷ 8 uit te werk, vra: hoe baie 8-e pas in 725? 8 × 90 = 720. Dis naby! Daar bly 725 − 720 = 5 oor. Dus 725 ÷ 8 = 90, rest 5.\n\nDie rest moet altyd kleiner wees as die deler. Was dit 8 of meer, kon jy nog ŉ groep van 8 maak. By deling deur 5 is die moontlike reste 0, 1, 2, 3 en 4: nooit 5 nie.',
        'To work out 725 ÷ 8, ask: how many 8s fit into 725? 8 × 90 = 720. That is close! 725 − 720 = 5 is left. So 725 ÷ 8 = 90, remainder 5.\n\nThe remainder must always be smaller than the divisor. If it were 8 or more, you could make another group of 8. When dividing by 5 the possible remainders are 0, 1, 2, 3 and 4: never 5.',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Wat beteken die rest in die storie?', 'What does the remainder mean in the story?'),
      text: B(
        '100 mense sit op banke vir 6. 100 ÷ 6 = 16, rest 4. Maar die 4 mense moet ook sit: ons het 17 banke nodig. Hier rond ons op.\n\nEiers: 100 eiers in houers van 6. 16 volle houers kan ons verkoop; die 4 eiers bly oor. Hier gebruik ons net die hele getal.\n\nDink altyd: wat vra die vraag?',
        '100 people sit on benches for 6. 100 ÷ 6 = 16, remainder 4. But the 4 people must sit too: we need 17 benches. Here we round up.\n\nEggs: 100 eggs in boxes of 6. We can sell 16 full boxes; the 4 eggs are left over. Here we use just the whole number.\n\nAlways think: what does the question ask?',
      ),
      pic: 'egg',
      fun: B('ŉ Minibus-taxi het gewoonlik 15 passasiers: 200 mense het 14 taxis nodig, want 13 taxis vervoer net 195.', 'A minibus taxi usually carries 15 passengers: 200 people need 14 taxis, because 13 taxis carry only 195.'),
    },
    {
      title: B('Kontroleer met maal', 'Check with multiplying'),
      text: B(
        'Deling en vermenigvuldiging is teenoorgesteld. As jy 47 × 9 + 5 = 428 weet, dan is 428 ÷ 9 = 47, rest 5.\n\nOm ŉ deling te kontroleer: vermenigvuldig die antwoord met die deler en tel die rest by. 90 × 8 + 5 = 725 ✓\n\nVinnige toetse: ŉ getal is deelbaar deur 2 as dit ewe is, deur 5 as dit op 0 of 5 eindig, en deur 10 as dit op 0 eindig.',
        'Division and multiplication are opposites. If you know 47 × 9 + 5 = 428, then 428 ÷ 9 = 47, remainder 5.\n\nTo check a division: multiply the answer by the divisor and add the remainder. 90 × 8 + 5 = 725 ✓\n\nQuick tests: a number is divisible by 2 if it is even, by 5 if it ends in 0 or 5, and by 10 if it ends in 0.',
      ),
      pic: 'check-mark-button',
    },
  ],
  asks: [
    k(1, ['Bereken 17 ÷ 5.', 'Work out 17 ÷ 5.'], ['3, rest 2', '3, remainder 2'], [['2, rest 3', '2, remainder 3'], ['3, rest 5', '3, remainder 5'], ['4, rest 2', '4, remainder 2']], ['5 × 3 = 15 en 17 − 15 = 2.', '5 × 3 = 15 and 17 − 15 = 2.']),
    k(1, ['Bereken 56 ÷ 8.', 'Work out 56 ÷ 8.'], S('7'), [S('6'), S('8'), S('48')], ['8 × 7 = 56.', '8 × 7 = 56.']),
    k(1, ['Wat is die rest van 23 ÷ 4?', 'What is the remainder of 23 ÷ 4?'], S('3'), [S('5'), S('2'), S('4')], ['4 × 5 = 20 en 23 − 20 = 3.', '4 × 5 = 20 and 23 − 20 = 3.']),
    k(1, ['Watter getal is deelbaar deur 10?', 'Which number is divisible by 10?'], S('70'), [S('45'), S('15'), S('82')], ['Getalle wat op 0 eindig, is deelbaar deur 10.', 'Numbers that end in 0 are divisible by 10.']),
    k(2, ['Bereken 725 ÷ 8.', 'Work out 725 ÷ 8.'], ['90, rest 5', '90, remainder 5'], [['90, rest 7', '90, remainder 7'], ['91, rest 3', '91, remainder 3'], ['90, rest 15', '90, remainder 15']], ['8 × 90 = 720; 725 − 720 = 5.', '8 × 90 = 720; 725 − 720 = 5.']),
    k(2, ['Bereken 432 ÷ 6.', 'Work out 432 ÷ 6.'], S('72'), [S('62'), S('82'), S('726')], ['6 × 70 = 420 en 6 × 2 = 12; 70 + 2 = 72.', '6 × 70 = 420 and 6 × 2 = 12; 70 + 2 = 72.']),
    k(2, ['Bereken 1 000 ÷ 7.', 'Work out 1 000 ÷ 7.'], ['142, rest 6', '142, remainder 6'], [['142, rest 4', '142, remainder 4'], ['140, rest 20', '140, remainder 20'], ['143, rest 1', '143, remainder 1']], ['7 × 142 = 994; 1 000 − 994 = 6.', '7 × 142 = 994; 1 000 − 994 = 6.']),
    k(2, ['Watter getal kan NIE ŉ rest wees as jy deur 5 deel nie?', 'Which number can NOT be a remainder when you divide by 5?'], S('5'), [S('0'), S('3'), S('4')], ['Die rest is altyd kleiner as die deler.', 'The remainder is always smaller than the divisor.']),
    k(2, ['Bereken 948 ÷ 4.', 'Work out 948 ÷ 4.'], S('237'), [S('227'), S('247'), S('273')], ['4 × 200 = 800; 4 × 37 = 148; 800 + 148 = 948.', '4 × 200 = 800; 4 × 37 = 148; 800 + 148 = 948.']),
    k(2, ['Bereken 600 ÷ 5.', 'Work out 600 ÷ 5.'], S('120'), [S('12'), S('1 200'), S('100')], ['60 ÷ 5 = 12, dan × 10 = 120.', '60 ÷ 5 = 12, then × 10 = 120.']),
    k(3, ['100 mense sit op banke vir 6. Hoeveel banke is nodig?', '100 people sit on benches for 6. How many benches are needed?'], S('17'), [S('16'), S('18'), S('6')], ['16 banke het plek vir 96; die laaste 4 mense het ŉ 17de bank nodig.', '16 benches seat 96; the last 4 people need a 17th bench.']),
    k(3, ['47 × 9 + 5 = 428. Watter deling bewys dit?', '47 × 9 + 5 = 428. Which division does this prove?'], ['428 ÷ 9 = 47, rest 5', '428 ÷ 9 = 47, remainder 5'], [['428 ÷ 47 = 9, rest 5', '428 ÷ 47 = 9, remainder 5'], ['428 ÷ 5 = 9, rest 47', '428 ÷ 5 = 9, remainder 47'], ['47 ÷ 9 = 428, rest 5', '47 ÷ 9 = 428, remainder 5']], ['Die rest (5) is kleiner as die deler (9), dus pas 428 ÷ 9.', 'The remainder (5) is smaller than the divisor (9), so it fits 428 ÷ 9.']),
    k(3, ['Mama verdeel 83 vetkoek eweredig onder 9 kinders. Hoeveel kry elk en hoeveel bly oor?', 'Mama shares 83 vetkoek equally among 9 children. How many does each get and how many are left over?'], ['9 elk en 2 oor', '9 each and 2 left over'], [['8 elk en 11 oor', '8 each and 11 left over'], ['9 elk en 1 oor', '9 each and 1 left over'], ['10 elk en niks oor', '10 each and none left over']], ['9 × 9 = 81 en 83 − 81 = 2.', '9 × 9 = 81 and 83 − 81 = 2.']),
    k(3, ['250 lekkers word in sakkies van 8 gepak. Hoeveel volle sakkies is daar?', '250 sweets are packed in bags of 8. How many full bags are there?'], S('31'), [S('32'), S('30'), S('250')], ['8 × 31 = 248; die 2 oorblywende lekkers vul nie ŉ sak nie.', '8 × 31 = 248; the 2 remaining sweets do not fill a bag.']),
    k(3, ['Bereken 2 000 ÷ 8.', 'Work out 2 000 ÷ 8.'], S('250'), [S('25'), S('2 500'), S('200')], ['8 × 250 = 2 000. (8 × 25 = 200.)', '8 × 250 = 2 000. (8 × 25 = 200.)']),
    k(3, ['Watter getal is deelbaar deur sowel 2 as 5?', 'Which number is divisible by both 2 and 5?'], S('130'), [S('125'), S('152'), S('135')], ['Dit moet ewe wees en op 0 of 5 eindig: dus op 0.', 'It must be even and end in 0 or 5: so it ends in 0.']),
    k(4, ['200 mense moet met taxi\'s ry wat elk 15 passasiers vervoer. Hoeveel taxi\'s is nodig?', '200 people must travel in taxis that carry 15 passengers each. How many taxis are needed?'], S('14'), [S('13'), S('15'), S('12')], ['200 ÷ 15 = 13, rest 5. Die 5 mense het ŉ 14de taxi nodig.', '200 ÷ 15 = 13, remainder 5. The 5 people need a 14th taxi.']),
    k(4, ['Piet sê 725 ÷ 8 = 89, rest 13. Waarom kan dit nie reg wees nie?', 'Piet says 725 ÷ 8 = 89, remainder 13. Why can that not be right?'], ['Die rest 13 is groter as die deler 8; daar pas nog ŉ groep van 8: 90, rest 5.', 'The remainder 13 is bigger than the divisor 8; another group of 8 fits: 90, remainder 5.'], [['Reste moet ewe getalle wees.', 'Remainders must be even numbers.'], ['Die rest moet kleiner as die antwoord (89) wees.', 'The remainder must be smaller than the answer (89).'], ['Daar moet geen rest wees nie.', 'There must be no remainder.']], ['Kontroleer: 89 × 8 + 13 = 725, maar met 13 kan jy nog ŉ 8 afhaal.', 'Check: 89 × 8 + 13 = 725, but from the 13 you can still take another 8.']),
    k(4, ['ŉ Getal word deur 6 gedeel en die rest is 5. Watter getal kan dit wees?', 'A number is divided by 6 and the remainder is 5. Which number could it be?'], S('47'), [S('48'), S('45'), S('50')], ['47 = 7 × 6 + 5.', '47 = 7 × 6 + 5.']),
    k(4, ['R900 word eweredig onder 7 mense verdeel. Hoeveel kry elkeen en hoeveel bly oor?', 'R900 is shared equally among 7 people. How much does each get and how much is left over?'], ['R128 elk en R4 oor', 'R128 each and R4 left over'], [['R129 elk en niks oor', 'R129 each and none left over'], ['R128 elk en R14 oor', 'R128 each and R14 left over'], ['R130 elk en R4 oor', 'R130 each and R4 left over']], ['7 × 128 = 896 en 900 − 896 = 4.', '7 × 128 = 896 and 900 − 896 = 4.']),
    k(4, ['ŉ Bus vervoer 65 leerders. 400 leerders gaan op ŉ uitstappie. Hoeveel busse is nodig?', 'A bus carries 65 learners. 400 learners go on an outing. How many buses are needed?'], S('7'), [S('6'), S('8'), S('5')], ['6 × 65 = 390; die laaste 10 leerders het ŉ 7de bus nodig.', '6 × 65 = 390; the last 10 learners need a 7th bus.']),
    k(5, ['Tussen 20 en 30 is daar ŉ getal wat rest 2 los as jy deur 5 deel EN rest 3 as jy deur 4 deel. Watter een?', 'Between 20 and 30 there is a number that leaves remainder 2 when divided by 5 AND remainder 3 when divided by 4. Which one?'], S('27'), [S('22'), S('23'), S('26')], ['27 = 5 × 5 + 2 en 27 = 4 × 6 + 3.', '27 = 5 × 5 + 2 and 27 = 4 × 6 + 3.']),
    k(5, ['1 000 penne moet almal in houers van 12 gepak word (die laaste mag nie vol wees nie). Hoeveel houers is nodig?', 'All 1 000 pens must be packed in boxes of 12 (the last box need not be full). How many boxes are needed?'], S('84'), [S('83'), S('85'), S('82')], ['1 000 ÷ 12 = 83, rest 4 (83 × 12 = 996); die 4 oorblywende penne vul ŉ 84ste houer.', '1 000 ÷ 12 = 83, remainder 4 (83 × 12 = 996); the 4 remaining pens fill an 84th box.']),
    k(5, ['By watter deler laat 100 ŉ rest van 4?', 'Dividing 100 by which divisor leaves a remainder of 4?'], S('6'), [S('7'), S('9'), S('11')], ['100 = 16 × 6 + 4. Deur 7 is die rest 2; deur 9 en 11 is dit 1.', '100 = 16 × 6 + 4. By 7 the remainder is 2; by 9 and 11 it is 1.']),
  ],
};

// ───────────────────────── Unit 10: word problems ─────────────────────────

const TAPE = `
<rect x="40" y="60" width="320" height="46" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2.5"/>
<rect x="40" y="150" width="190" height="46" rx="6" fill="#ffd9b0" stroke="#333" stroke-width="2.5"/>
<rect x="230" y="150" width="130" height="46" rx="6" fill="#fff" stroke="#d9534f" stroke-width="3" stroke-dasharray="8 5"/>
<path d="M230 120V212M360 120V212" stroke="#333" stroke-width="1.5" stroke-dasharray="3 3"/>
<path d="M232 222H358" stroke="#d9534f" stroke-width="3"/><path d="M232 222l8 -6M232 222l8 6M358 222l-8 -6M358 222l-8 6" stroke="#d9534f" stroke-width="3"/>`;

const SHARE_BAR = (() => {
  let s = '';
  for (let i = 0; i < 13; i++) s += `<rect x="${30 + i * 26.5}" y="110" width="26.5" height="60" fill="${i < 7 ? '#cfe8f7' : '#ffd9b0'}" stroke="#333" stroke-width="2"/>`;
  s += '<path d="M30 190H215M215 190V184M30 190V184" stroke="#333" stroke-width="2"/><path d="M215 190H375M375 190V184" stroke="#333" stroke-width="2"/>';
  return s;
})();

const U10: Unit = {
  id: 'maths-word-problems',
  title: B('Woordprobleme: verdeel, groepeer, vergelyk', 'Word problems: share, group, compare'),
  blurb: B('Elke storie versteek ŉ bewerking. Vind dit, en die som los homself op.', 'Every story hides an operation. Find it and the sum solves itself.'),
  pic: 'shopping-cart',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 1, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }, { grade: 5, term: 2, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }, { grade: 6, term: 2, subject: 'Mathematics', topic: 'Problem solving: sharing, grouping, comparing, ratio and rate' }],
  pages: [
    {
      title: B('Wat versteek in die storie?', 'What is hiding in the story?'),
      text: B(
        'Lees die storie twee keer. Vra: wat weet ek en wat soek ek? Teken dan ŉ stafie-model: ŉ lang stafie vir die groter getal, ŉ korter een vir die kleiner een, en wys die onbekende.\n\nVergelyking deur verskil: Jan verkoop 65 346 onderdele; Tina moet nog 34 968 verkoop om gelyk te wees. Tina se verkope tot dusver = 65 346 − 34 968 = 30 378.',
        'Read the story twice. Ask: what do I know and what do I want to find? Then draw a bar model: a long bar for the bigger number, a shorter one for the smaller number, and show the unknown.\n\nComparing by difference: Jan sells 65 346 parts; Tina must still sell 34 968 to be equal. Tina\'s sales so far = 65 346 − 34 968 = 30 378.',
      ),
      diagram: {
        svg: TAPE,
        parts: [
          { id: 'jan', x: 200, y: 83, name: B('Jan se stafie', 'Jan\'s bar'), info: B('Die groter getal: 65 346.', 'The bigger number: 65 346.') },
          { id: 'tina', x: 135, y: 173, name: B('Tina se stafie', 'Tina\'s bar'), info: B('Die onbekende: wat Tina reeds verkoop het.', 'The unknown: what Tina has already sold.') },
          { id: 'equal', x: 350, y: 83, name: B('Einde van die stafie', 'End of the bar'), info: B('Tina se stafie plus die verskil is net so lank soos Jan s\'n.', 'Tina\'s bar plus the difference is just as long as Jan\'s.') },
          { id: 'gap', x: 295, y: 173, name: B('Die verskil', 'The difference'), info: B('Die stuk wat Tina nog nodig het: 34 968.', 'The part Tina still needs: 34 968.') },
        ],
      },
    },
    {
      title: B('Hoeveel keer meer, en koers', 'How many times as many, and rate'),
      text: B(
        'Jy kan ook vergelyk met "hoeveel keer": Sam het 4 keer soveel albasters as Lerato wat 12 het: 4 × 12 = 48.\n\nKoers (tempo) is ŉ vergelyking tussen twee verskillende soorte dinge, soos kg per sak of rand per kg. 12 sakke suiker het ŉ totale massa van 300 kg. Een sak: 300 ÷ 12 = 25 kg.\n\nSoek eers die waarde van een, dan van baie.',
        'You can also compare with "how many times": Sam has 4 times as many marbles as Lerato, who has 12: 4 × 12 = 48.\n\nA rate is a comparison between two different kinds of things, like kg per bag or rand per kg. 12 bags of sugar have a total mass of 300 kg. One bag: 300 ÷ 12 = 25 kg.\n\nFind the value of one first, then of many.',
      ),
      pic: 'balance-scale',
    },
    {
      title: B('Geld, wisselgeld en die beste koop', 'Money, change and the best buy'),
      text: B(
        'Geldstories: tel koste op, trek van die geld af wat jy betaal het, en kyk of die antwoord sin maak.\n\n3 brode teen R14 kos 3 × 14 = R42. Betaal R50: wisselgeld R8.\n\nBeste koop: vergelyk die prys van EEN kilogram. 2 kg vir R50 is R25 per kg. 5 kg vir R110 is R22 per kg, so die groter pak is goedkoper per kg.',
        'Money stories: add costs, subtract from the money you paid, and check that the answer makes sense.\n\n3 loaves at R14 cost 3 × 14 = R42. Pay R50: change R8.\n\nBest buy: compare the price of ONE kilogram. 2 kg for R50 is R25 per kg. 5 kg for R110 is R22 per kg, so the bigger pack is cheaper per kg.',
      ),
      pic: 'money-bag',
    },
    {
      title: B('Billik verdeel volgens ŉ verhouding', 'Sharing fairly in a ratio'),
      text: B(
        'Fred werk 7 uur en Daniel 6 uur. Saam verdien hulle R975. Billik is om volgens ure te deel.\n\nAltesaam 7 + 6 = 13 dele. Een deel: R975 ÷ 13 = R75. Fred: 7 × R75 = R525. Daniel: 6 × R75 = R450. Kontroleer: 525 + 450 = 975 ✓.',
        'Fred works 7 hours and Daniel 6 hours. Together they earn R975. It is fair to share by hours.\n\nAltogether 7 + 6 = 13 parts. One part: R975 ÷ 13 = R75. Fred: 7 × R75 = R525. Daniel: 6 × R75 = R450. Check: 525 + 450 = 975 ✓.',
      ),
      diagram: {
        svg: SHARE_BAR,
        parts: [
          { id: 'fred', x: 120, y: 140, name: B('Fred: 7 dele', 'Fred: 7 parts'), info: B('7 × R75 = R525.', '7 × R75 = R525.') },
          { id: 'daniel', x: 296, y: 140, name: B('Daniel: 6 dele', 'Daniel: 6 parts'), info: B('6 × R75 = R450.', '6 × R75 = R450.') },
          { id: 'total', x: 200, y: 190, name: B('Altesaam 13 dele', 'Altogether 13 parts'), info: B('7 + 6 = 13 ewe dele. Hulle is R975 werd.', '7 + 6 = 13 equal parts. Together they are worth R975.') },
          { id: 'part', x: 217, y: 140, name: B('Een deel = R75', 'One part = R75'), info: B('R975 ÷ 13 = R75. Elke blokkie is ewe veel werd.', 'R975 ÷ 13 = R75. Each little block is worth the same.') },
        ],
      },
    },
    {
      title: B('Stappe en kontrole', 'Steps and checking'),
      text: B(
        'Baie probleme het twee of meer stappe. ŉ Winkel skenk 875 speelgoed aan ŉ skool in bokse van 48. 875 ÷ 48 = 18, rest 11. Daar is 18 volle bokse, en die 11 het ŉ negentiende boks nodig: 19 bokse.\n\nKontroleer altyd: Is die antwoord redelik? ŉ Sak suiker kan nie 3 600 kg weeg as al 12 saam 300 kg weeg nie.',
        'Many problems have two or more steps. A shop donates 875 toys to a school in boxes of 48. 875 ÷ 48 = 18, remainder 11. There are 18 full boxes, and the 11 need a nineteenth box: 19 boxes.\n\nAlways check: is the answer reasonable? One bag of sugar cannot weigh 3 600 kg when all 12 together weigh 300 kg.',
      ),
      pic: 'light-bulb',
      fun: B('Tafelberg se kabelkar het ŉ draaiende vloer: dit draai een keer rond tydens die rit!', 'The Table Mountain cable car has a rotating floor: it turns around once during the ride!'),
    },
  ],
  asks: [
    k(1, ['12 sakke suiker het ŉ totale massa van 300 kg. Wat is die massa van een sak?', '12 bags of sugar have a total mass of 300 kg. What is the mass of one bag?'], S('25 kg'), [S('24 kg'), S('250 kg'), S('312 kg')], ['300 ÷ 12 = 25.', '300 ÷ 12 = 25.']),
    k(1, ['Thabo het R120 en Zinzi het R45. Hoeveel meer het Thabo?', 'Thabo has R120 and Zinzi has R45. How much more does Thabo have?'], S('R75'), [S('R165'), S('R85'), S('R65')], ['120 − 45 = 75.', '120 − 45 = 75.']),
    k(1, ['ŉ Pen kos R8. Hoeveel kos 6 penne?', 'One pen costs R8. How much do 6 pens cost?'], S('R48'), [S('R14'), S('R42'), S('R56')], ['6 × 8 = 48.', '6 × 8 = 48.']),
    k(1, ['24 leerders word in groepe van 4 verdeel. Hoeveel groepe is daar?', '24 learners are split into groups of 4. How many groups are there?'], S('6'), [S('28'), S('20'), S('96')], ['24 ÷ 4 = 6.', '24 ÷ 4 = 6.']),
    k(2, ['3 kg maalvleis kos R210. Wat is die prys per kg?', '3 kg of mince costs R210. What is the price per kg?'], S('R70'), [S('R630'), S('R207'), S('R7')], ['210 ÷ 3 = 70.', '210 ÷ 3 = 70.']),
    k(2, ['ŉ Taxi-tarief is R18 per persoon. Hoeveel kos dit vir 5 mense?', 'A taxi fare is R18 per person. How much does it cost for 5 people?'], S('R90'), [S('R23'), S('R85'), S('R900')], ['5 × 18 = 90.', '5 × 18 = 90.']),
    k(2, ['Lerato het 12 albasters. Sam het 4 keer soveel. Hoeveel het Sam?', 'Lerato has 12 marbles. Sam has 4 times as many. How many does Sam have?'], S('48'), [S('16'), S('8'), S('124')], ['4 × 12 = 48.', '4 × 12 = 48.']),
    k(2, ['ŉ Tou van 90 m word in stukke van 6 m gesny. Hoeveel stukke?', 'A rope of 90 m is cut into pieces of 6 m. How many pieces?'], S('15'), [S('84'), S('96'), S('540')], ['90 ÷ 6 = 15.', '90 ÷ 6 = 15.']),
    k(2, ['Zinzi koop 3 brode teen R14 elk en betaal R50. Hoeveel wisselgeld kry sy?', 'Zinzi buys 3 loaves at R14 each and pays R50. How much change does she get?'], S('R8'), [S('R36'), S('R42'), S('R12')], ['3 × 14 = 42; 50 − 42 = 8.', '3 × 14 = 42; 50 − 42 = 8.']),
    k(2, ['Sipho weeg 36 kg en sy pa 72 kg. Hoeveel keer so swaar is sy pa?', 'Sipho weighs 36 kg and his father 72 kg. How many times as heavy is his father?'], ['2 keer', '2 times'], [['4 keer', '4 times'], ['36 keer', '36 times'], ['108 keer', '108 times']], ['72 ÷ 36 = 2.', '72 ÷ 36 = 2.']),
    k(3, ['Jan verkoop 65 346 onderdele. Tina moet nog 34 968 verkoop om gelyk te wees. Hoeveel het Tina reeds verkoop?', 'Jan sells 65 346 parts. Tina must still sell 34 968 to be equal. How many has Tina already sold?'], S('30 378'), [S('100 314'), S('31 378'), S('30 478')], ['65 346 − 34 968 = 30 378. Kontroleer: 30 378 + 34 968 = 65 346.', '65 346 − 34 968 = 30 378. Check: 30 378 + 34 968 = 65 346.']),
    k(3, ['ŉ Winkel skenk 875 speelgoed aan ŉ skool, in bokse van 48. Hoeveel bokse is nodig?', 'A shop donates 875 toys to a school, in boxes of 48. How many boxes are needed?'], S('19'), [S('18'), S('17'), S('20')], ['18 bokse hou 864; die laaste 11 speelgoed het ŉ 19de boks nodig.', '18 boxes hold 864; the last 11 toys need a 19th box.']),
    k(3, ['Fred werk 7 uur en Daniel 6 uur. Saam verdien hulle R975, wat volgens ure gedeel word. Hoeveel kry Fred?', 'Fred works 7 hours and Daniel 6 hours. Together they earn R975, shared according to hours. How much does Fred get?'], S('R525'), [S('R450'), S('R500'), S('R650')], ['975 ÷ 13 = 75; 7 × 75 = 525.', '975 ÷ 13 = 75; 7 × 75 = 525.']),
    k(3, ['ŉ Sak rys van 10 kg kos R150. Wat kos 4 kg teen dieselfde prys?', 'A 10 kg bag of rice costs R150. What do 4 kg cost at the same price?'], S('R60'), [S('R40'), S('R600'), S('R15')], ['Een kg is R15; 4 × 15 = 60.', 'One kg is R15; 4 × 15 = 60.']),
    k(3, ['Watter is die beste koop?', 'Which is the best buy?'], ['5 kg vir R110 (R22 per kg)', '5 kg for R110 (R22 per kg)'], [['2 kg vir R50, want R50 is minder as R110', '2 kg for R50, because R50 is less than R110'], ['2 kg vir R50 (R20 per kg)', '2 kg for R50 (R20 per kg)'], ['Hulle is dieselfde per kg', 'They are the same per kg']], ['2 kg vir R50 is R25 per kg; 5 kg vir R110 is R22 per kg.', '2 kg for R50 is R25 per kg; 5 kg for R110 is R22 per kg.']),
    k(3, ['4 reënwatertenks hou elk 250 liter en 3 hou elk 500 liter. Hoeveel water is dit altesaam?', '4 rainwater tanks hold 250 litres each and 3 hold 500 litres each. How much water is that altogether?'], ['2 500 liter', '2 500 litres'], [['1 750 liter', '1 750 litres'], ['3 500 liter', '3 500 litres'], ['750 liter', '750 litres']], ['4 × 250 = 1 000 en 3 × 500 = 1 500; saam 2 500.', '4 × 250 = 1 000 and 3 × 500 = 1 500; together 2 500.']),
    k(4, ['Tom het R40 meer as Ann. Ann het R65. Lindi sê Tom het R25. Wie is reg?', 'Tom has R40 more than Ann. Ann has R65. Lindi says Tom has R25. Who is right?'], ['Lindi is verkeerd: "meer as" beteken optel, so Tom het R105.', 'Lindi is wrong: "more than" means add, so Tom has R105.'], [['Lindi is reg: R25.', 'Lindi is right: R25.'], ['Tom het R2 600.', 'Tom has R2 600.'], ['Tom het ook R65.', 'Tom also has R65.']], ['65 + 40 = 105. Maak seker die antwoord pas by die woord "meer".', '65 + 40 = 105. Make sure the answer fits the word "more".']),
    k(4, ['ŉ Pak van 6 jogurts kos R42. Bonolo het 15 jogurts nodig en koop net pakke. Wat is die minste wat sy betaal?', 'A pack of 6 yoghurts costs R42. Bonolo needs 15 yoghurts and buys only packs. What is the least she pays?'], S('R126'), [S('R105'), S('R84'), S('R252')], ['15 ÷ 6 = 2, rest 3, dus 3 pakke: 3 × 42 = 126.', '15 ÷ 6 = 2, remainder 3, so 3 packs: 3 × 42 = 126.']),
    k(4, ['Elke leerder verkoop 12 koekies teen R5. 28 leerders doen mee. Hoeveel geld kry hulle?', 'Each learner sells 12 cupcakes at R5 each. 28 learners take part. How much money do they raise?'], S('R1 680'), [S('R168'), S('R1 480'), S('R3 360')], ['28 × 12 = 336 koekies; 336 × 5 = R1 680.', '28 × 12 = 336 cupcakes; 336 × 5 = R1 680.']),
    k(4, ['70 spelers en ondersteuners moet ry. 3 minibusse het elk 15 plekke en daar is 12 plekke in motors. Hoeveel plekke kort?', '70 players and fans must travel. 3 minibuses have 15 seats each and there are 12 seats in cars. How many seats are short?'], S('13'), [S('25'), S('57'), S('15')], ['3 × 15 = 45; 45 + 12 = 57; 70 − 57 = 13.', '3 × 15 = 45; 45 + 12 = 57; 70 − 57 = 13.']),
    k(4, ['Die kabelkar vervoer 65 mense per rit en doen 8 ritte per uur. Hoeveel mense in 5 uur?', 'The cable car carries 65 people per trip and makes 8 trips an hour. How many people in 5 hours?'], S('2 600'), [S('325'), S('520'), S('2 560')], ['65 × 8 = 520 per uur; 520 × 5 = 2 600.', '65 × 8 = 520 per hour; 520 × 5 = 2 600.']),
    k(5, ['Thandi werk 5 uur en Pieter 3 uur. Saam verdien hulle R640, billik volgens ure. Wat kry elkeen?', 'Thandi works 5 hours and Pieter 3 hours. Together they earn R640, shared fairly by hours. What does each get?'], ['Thandi R400 en Pieter R240', 'Thandi R400 and Pieter R240'], [['R320 elk', 'R320 each'], ['Thandi R240 en Pieter R400', 'Thandi R240 and Pieter R400'], ['Thandi R450 en Pieter R190', 'Thandi R450 and Pieter R190']], ['5 + 3 = 8 dele; R640 ÷ 8 = R80 per deel; 5 × 80 = 400 en 3 × 80 = 240.', '5 + 3 = 8 parts; R640 ÷ 8 = R80 per part; 5 × 80 = 400 and 3 × 80 = 240.']),
    k(5, ['ŉ Gesin van 5 gebruik 120 liter water per persoon per dag. Hul tenk hou 6 000 liter. Vir hoeveel dae sal dit hou?', 'A family of 5 uses 120 litres of water per person per day. Their tank holds 6 000 litres. For how many days will it last?'], ['10 dae', '10 days'], [['50 dae', '50 days'], ['5 dae', '5 days'], ['12 dae', '12 days']], ['5 × 120 = 600 liter per dag; 6 000 ÷ 600 = 10.', '5 × 120 = 600 litres per day; 6 000 ÷ 600 = 10.']),
    k(5, ['Ben sê: "12 sakke suiker het ŉ totale massa van 300 kg, dus weeg een sak 300 × 12 = 3 600 kg." Watter stelling is reg?', 'Ben says: "12 bags of sugar have a total mass of 300 kg, so one bag weighs 300 × 12 = 3 600 kg." Which statement is correct?'], ['Dit is verkeerd: een sak kan nie meer as al 12 saam weeg nie; 300 ÷ 12 = 25 kg.', 'That is wrong: one bag cannot weigh more than all 12 together; 300 ÷ 12 = 25 kg.'], [['Hy is reg, want vermenigvuldiging gee die massa van een.', 'He is right, because multiplying gives the mass of one.'], ['Dit moet 300 − 12 = 288 kg wees.', 'It should be 300 − 12 = 288 kg.'], ['Dit moet 300 + 12 = 312 kg wees.', 'It should be 300 + 12 = 312 kg.']], ['Een deel van ŉ geheel is altyd kleiner as die geheel: deel, nie maal nie.', 'One part of a whole is always smaller than the whole: divide, do not multiply.']),
  ],
};

export const UNITS_MATHS1: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
