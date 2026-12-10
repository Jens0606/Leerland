// Deep course "maths" (Wiskunde), units 31–40 of the CAPS outline: multiplying larger numbers, long division,
// factors and multiples, mixed numbers and fractions of amounts, angles, transformations, averages and double
// bar graphs, temperature, volume, decimal fractions. Decimal comma; numbers of 4+ digits use a non-breaking space.
import { B, type Ask, type Unit } from './kit';

type P = [string, string];
const NB = ' ';
/** thousands of a plain written number get a non-breaking space, so a number never breaks over two lines */
const fix = (s: string) => s.replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NB}`);
const BB = (af: string, en: string) => B(fix(af), fix(en));
/** format a number: space between thousands, decimal comma */
const N = (x: number, dp?: number): string => {
  const s = dp === undefined ? String(x) : x.toFixed(dp);
  const [i, d] = s.split('.');
  const neg = i.startsWith('-');
  const digits = neg ? i.slice(1) : i;
  const g = digits.replace(/\B(?=(\d{3})+(?!\d))/g, NB);
  return (neg ? '−' : '') + g + (d ? ',' + d : '');
};
/** rand amount */
const R = (x: number) => 'R' + (Number.isInteger(x) ? N(x) : N(x, 2));

/** one question: hardness, question, right answer, three wrong answers, why (each as [Afrikaans, English]) */
const k = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  hard,
  q: BB(...q),
  a: BB(...a),
  wrong: [BB(...w[0]), BB(...w[1]), BB(...w[2])],
  why: BB(...why),
  ...(pic ? { pic } : {}),
});
/** a question whose answers are the same in both languages (numbers, expressions) */
const kn = (hard: Ask['hard'], q: P, a: string, w: [string, string, string], why: P, pic?: string): Ask =>
  k(hard, q, [a, a], [[w[0], w[0]], [w[1], w[1]], [w[2], w[2]]], why, pic);

const STROKE = 'stroke="#333" stroke-width="2"';
const rect = (x: number, y: number, w: number, h: number, fill: string, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${STROKE} ${extra}/>`;

// ───────────────────────── Unit 31: multiplying larger numbers ─────────────────────────

const AREA_MODEL = `
${rect(60, 40, 220, 130, '#cfe8f7')}${rect(280, 40, 60, 130, '#ffe3a8')}${rect(60, 170, 220, 60, '#d5ecc2')}${rect(280, 170, 60, 60, '#f6b8c6')}
<path d="M60 30 V22 H340 V30 M280 22 V30" fill="none" ${STROKE}/>
<path d="M50 40 H42 V230 H50 M42 170 H50" fill="none" ${STROKE}/>
`;

const U31: Unit = {
  id: 'maths-multiply-larger',
  title: B('Vermenigvuldiging van groot getalle', 'Multiplying larger numbers'),
  blurb: B('Maal 3- en 4-syfer-getalle met die rooster- en kolommetode en kyk of jou antwoord kan klop.', 'Multiply 3- and 4-digit numbers with the grid and column methods, and check that your answer can be right.'),
  pic: 'multiply',
  ages: ['9-11'],
  pages: [
    {
      title: B('Skat eers, maal dan', 'Estimate first, then multiply'),
      text: B(
        'Voordat jy groot getalle vermenigvuldig, skat jy eers. Rond af na die naaste tiental of honderdtal: 198 × 52 is naby 200 × 50 = 10 000. Jou skatting is nie die antwoord nie, maar dit wys waar die antwoord moet lê.\n\nOnthou ook: as jy met 10 maal, skuif elke syfer een plek na links; met 100, twee plekke. So 4 362 × 100 = 436 200. Hierdie kortpad help in elke metode wat volg.',
        'Before you multiply big numbers, estimate first. Round to the nearest ten or hundred: 198 × 52 is close to 200 × 50 = 10 000. An estimate is not the answer, but it shows where the answer must lie.\n\nRemember too: when you multiply by 10, every digit moves one place to the left; by 100, two places. So 4 362 × 100 = 436 200. This trick helps in every method that follows.',
      ),
      pic: 'abacus',
    },
    {
      title: B('Die roostermetode', 'The grid method'),
      text: B(
        'Kom ons bereken 34 × 26. Breek elke getal in tiene en ene: 34 = 30 + 4 en 26 = 20 + 6. Teken ŉ reghoek met vier blokke. Die oppervlakte van elke blok is ŉ gedeeltelike produk:\n30 × 20 = 600, 4 × 20 = 80, 30 × 6 = 180 en 4 × 6 = 24.\n\nTel hulle almal by: 600 + 80 + 180 + 24 = 884. Tik die kolle om elke blok te sien.',
        'Let us work out 34 × 26. Break each number into tens and ones: 34 = 30 + 4 and 26 = 20 + 6. Draw a rectangle with four blocks. The area of each block is a partial product:\n30 × 20 = 600, 4 × 20 = 80, 30 × 6 = 180 and 4 × 6 = 24.\n\nAdd them all: 600 + 80 + 180 + 24 = 884. Tap the dots to see each block.',
      ),
      diagram: {
        svg: AREA_MODEL,
        parts: [
          { id: 'top', x: 170, y: 22, name: B('34 = 30 + 4', '34 = 30 + 4'), info: B('Die lengte van die reghoek word in 30 en 4 gebreek.', 'The length of the rectangle is broken into 30 and 4.') },
          { id: 'side', x: 36, y: 135, name: B('26 = 20 + 6', '26 = 20 + 6'), info: B('Die hoogte word in 20 en 6 gebreek.', 'The height is broken into 20 and 6.') },
          { id: 'big', x: 170, y: 105, name: B('30 × 20 = 600', '30 × 20 = 600'), info: B('Die grootste blok: tiene maal tiene.', 'The biggest block: tens times tens.') },
          { id: 'tr', x: 310, y: 105, name: B('4 × 20 = 80', '4 × 20 = 80'), info: B('Ene maal tiene.', 'Ones times tens.') },
          { id: 'bl', x: 170, y: 200, name: B('30 × 6 = 180', '30 × 6 = 180'), info: B('Tiene maal ene.', 'Tens times ones.') },
          { id: 'br', x: 310, y: 200, name: B('4 × 6 = 24', '4 × 6 = 24'), info: B('Die kleinste blok: ene maal ene.', 'The smallest block: ones times ones.') },
        ],
      },
    },
    {
      title: B('Die kolommetode', 'The column method'),
      text: B(
        'Dis dieselfde idee, maar netjies onder mekaar. Neem 245 × 36.\n• Eerste lyn: 245 × 6 = 1 470.\n• Tweede lyn: 245 × 30 = 7 350. Skryf eers ŉ 0 op die ene-plek, want jy maal met tiene!\n• Tel die lyne by: 1 470 + 7 350 = 8 820.\n\nDie 0 in die tweede lyn is waar die meeste foute insluip. Vergeet jy dit, is jou antwoord tien keer te klein.',
        'It is the same idea, written neatly under each other. Take 245 × 36.\n• First line: 245 × 6 = 1 470.\n• Second line: 245 × 30 = 7 350. First write a 0 in the ones place, because you are multiplying by tens!\n• Add the lines: 1 470 + 7 350 = 8 820.\n\nThe 0 in the second line is where most mistakes creep in. Forget it, and your answer is ten times too small.',
      ),
      pic: 'pencil',
    },
    {
      title: B('Nog groter: 4 syfers maal 3 syfers', 'Even bigger: 4 digits by 3 digits'),
      text: B(
        'Vir 4 362 × 108 maak jy drie lyne, maar die tiene-lyn is net nulle, so jy kan dit oorslaan:\n• 4 362 × 8 = 34 896\n• 4 362 × 100 = 436 200\n• Totaal: 34 896 + 436 200 = 471 096.\n\nSkatting: 4 362 × 100 is ongeveer 436 000, so 471 096 lyk redelik. As jy 47 096 of 4 710 960 gekry het, sou jy weet iets is verkeerd.',
        'For 4 362 × 108 you make three lines, but the tens line is only zeros, so you may skip it:\n• 4 362 × 8 = 34 896\n• 4 362 × 100 = 436 200\n• Total: 34 896 + 436 200 = 471 096.\n\nEstimate: 4 362 × 100 is about 436 000, so 471 096 looks reasonable. If you had got 47 096 or 4 710 960, you would know something is wrong.',
      ),
      pic: 'input-numbers',
      fun: B('Antieke Egiptenare het sonder maaltafels vermenigvuldig: hulle het getalle gedurig verdubbel en die regte verdubbelings bymekaargetel.', 'Ancient Egyptians multiplied without times tables: they kept doubling a number and added up the right doublings.'),
    },
    {
      title: B('Kontroleer jou antwoord', 'Check your answer'),
      text: B(
        'Goeie wiskundiges kontroleer. Drie maniere:\n1. Skatting: is die antwoord naby jou afgeronde berekening?\n2. Laaste syfer: 245 × 36 moet op 0 eindig, want 5 × 6 = 30.\n3. Omgekeerde bewerking: 8 820 ÷ 36 moet weer 245 gee. Of gebruik ŉ sakrekenaar om te toets.\n\nWanneer ŉ woordsom vra "hoeveel altesaam?", dink: is dit vermenigvuldiging van rye maal items per ry?',
        'Good mathematicians check. Three ways:\n1. Estimate: is the answer near your rounded calculation?\n2. Last digit: 245 × 36 must end in 0, because 5 × 6 = 30.\n3. Inverse operation: 8 820 ÷ 36 must give 245 again. Or use a calculator to test.\n\nWhen a word problem asks "how many altogether?", think: is it rows times items per row?',
      ),
      pic: 'check-mark-button',
    },
  ],
  asks: [
    kn(1, ['Wat is 30 × 400?', 'What is 30 × 400?'], N(12000), [N(1200), N(120000), N(430)], ['3 × 4 = 12, en daar is drie nulle: 12 000.', '3 × 4 = 12, and there are three zeros: 12 000.']),
    kn(1, ['In 34 × 26 breek ons 34 in 30 + 4 en 26 in 20 + 6. Wat is 30 × 20?', 'In 34 × 26 we break 34 into 30 + 4 and 26 into 20 + 6. What is 30 × 20?'], '600', ['60', '6 000', '50'], ['3 × 2 = 6, plus twee nulle: 600.', '3 × 2 = 6, plus two zeros: 600.']),
    kn(1, ['Wat is ŉ goeie skatting vir 198 × 52?', 'What is a good estimate for 198 × 52?'], N(10000), [N(1000), N(100000), N(9000)], ['198 ≈ 200 en 52 ≈ 50. 200 × 50 = 10 000.', '198 ≈ 200 and 52 ≈ 50. 200 × 50 = 10 000.']),
    kn(1, ['Die eerste lyn van 245 × 36 is 245 × 6. Wat is dit?', 'The first line of 245 × 36 is 245 × 6. What is it?'], N(1470), [N(1230), N(1420), N(14700)], ['200 × 6 = 1 200, 40 × 6 = 240, 5 × 6 = 30; 1 200 + 240 + 30 = 1 470.', '200 × 6 = 1 200, 40 × 6 = 240, 5 × 6 = 30; 1 200 + 240 + 30 = 1 470.']),
    kn(2, ['Bereken 34 × 26.', 'Work out 34 × 26.'], String(34 * 26), ['272', '784', N(8840)], ['34 × 6 = 204 en 34 × 20 = 680; 204 + 680 = 884.', '34 × 6 = 204 and 34 × 20 = 680; 204 + 680 = 884.']),
    kn(2, ['Bereken 52 × 38.', 'Work out 52 × 38.'], N(52 * 38), [N(1576), '572', N(2076)], ['52 × 8 = 416 en 52 × 30 = 1 560; saam 1 976.', '52 × 8 = 416 and 52 × 30 = 1 560; together 1 976.']),
    kn(2, ['Wat is 60 × 700?', 'What is 60 × 700?'], N(42000), [N(4200), N(420000), '760'], ['6 × 7 = 42 en drie nulle volg.', '6 × 7 = 42, then three zeros follow.']),
    kn(2, ['Wat is 4 362 × 100?', 'What is 4 362 × 100?'], N(436200), [N(43620), N(4362000), N(4462)], ['Maal met 100: elke syfer skuif twee plekke links.', 'Multiplying by 100 moves every digit two places left.']),
    kn(2, ['Bereken 123 × 45.', 'Work out 123 × 45.'], N(123 * 45), [N(1107), N(5435), N(5635)], ['123 × 5 = 615 en 123 × 40 = 4 920; 615 + 4 920 = 5 535.', '123 × 5 = 615 and 123 × 40 = 4 920; 615 + 4 920 = 5 535.']),
    kn(2, ['ŉ Bakkery pak 125 soetgoed in elk van 18 sakkies. Hoeveel soetgoed is dit altesaam?', 'A shop packs 125 sweets into each of 18 bags. How many sweets is that altogether?'], N(125 * 18), [N(2050), N(2500), N(22500)], ['125 × 18 = 125 × 10 + 125 × 8 = 1 250 + 1 000 = 2 250.', '125 × 18 = 125 × 10 + 125 × 8 = 1 250 + 1 000 = 2 250.'], 'candy'),
    kn(3, ['Bereken 4 362 × 108.', 'Work out 4 362 × 108.'], N(4362 * 108), [N(78516), N(470096), N(436208)], ['4 362 × 100 = 436 200 en 4 362 × 8 = 34 896; saam 471 096.', '4 362 × 100 = 436 200 and 4 362 × 8 = 34 896; together 471 096.']),
    kn(3, ['Bereken 306 × 47.', 'Work out 306 × 47.'], N(306 * 47), [N(13482), N(3366), N(14482)], ['306 × 7 = 2 142 en 306 × 40 = 12 240; 2 142 + 12 240 = 14 382.', '306 × 7 = 2 142 and 306 × 40 = 12 240; 2 142 + 12 240 = 14 382.']),
    kn(3, ['ŉ Boer pak 245 lemoene in elk van 36 kratte. Hoeveel lemoene is dit?', 'A farmer packs 245 oranges into each of 36 crates. How many oranges is that?'], N(245 * 36), [N(1470), N(7350), N(8220)], ['245 × 36 = 1 470 + 7 350 = 8 820.', '245 × 36 = 1 470 + 7 350 = 8 820.'], 'tangerine'),
    kn(3, ['Watter is die beste skatting vir 4 362 × 108?', 'Which is the best estimate for 4 362 × 108?'], N(440000), [N(44000), N(4400000), N(4400)], ['4 400 × 100 = 440 000.', '4 400 × 100 = 440 000.']),
    k(3, ['Hoekom moet jy ŉ 0 onder die ene skryf wanneer jy 245 met die 3 in 36 vermenigvuldig?', 'Why must you write a 0 in the ones place when you multiply 245 by the 3 in 36?'], ['Want die 3 beteken 30, dus maal jy met tiene.', 'Because the 3 means 30, so you are multiplying by tens.'], [['Om die som mooi te laat lyk.', 'To make the sum look neat.'], ['Want 245 eindig op ŉ 5.', 'Because 245 ends in a 5.'], ['Om die antwoord met 3 te deel.', 'To divide the answer by 3.']], ['Die 3 is in die tientalle-plek: 3 tiene = 30.', 'The 3 is in the tens place: 3 tens = 30.']),
    kn(3, ['ŉ Stadion-afdeling het 38 rye met 46 sitplekke elk. Daar is 4 sulke afdelings. Hoeveel sitplekke is dit?', 'A stadium section has 38 rows of 46 seats each. There are 4 such sections. How many seats are there?'], N(38 * 46 * 4), [N(1748), N(6892), N(7992)], ['38 × 46 = 1 748; 1 748 × 4 = 6 992.', '38 × 46 = 1 748; 1 748 × 4 = 6 992.']),
    k(4, ['Zoe sê 245 × 36 = 2 450 + 1 470 = 3 920. Wat het sy verkeerd gedoen?', 'Zoe says 245 × 36 = 2 450 + 1 470 = 3 920. What did she do wrong?'], ['Sy het met 10 vermenigvuldig in plaas van met 30; die tweede lyn moes 7 350 wees.', 'She multiplied by 10 instead of 30; the second line should be 7 350.'], [['245 × 6 is nie 1 470 nie.', '245 × 6 is not 1 470.'], ['Sy moes die twee lyne van mekaar aftrek.', 'She should have subtracted the two lines.'], ['Niks; 3 920 is reg.', 'Nothing; 3 920 is correct.']], ['245 × 30 = 7 350, nie 2 450 nie. Reg: 1 470 + 7 350 = 8 820.', '245 × 30 = 7 350, not 2 450. Correct: 1 470 + 7 350 = 8 820.']),
    k(4, ['Watter een is groter, sonder om te bereken: 48 × 52 of 40 × 50?', 'Which is greater, without calculating: 48 × 52 or 40 × 50?'], ['48 × 52, want albei getalle is groter as 40 en 50.', '48 × 52, because both numbers are bigger than 40 and 50.'], [['40 × 50, want dit eindig op nulle.', '40 × 50, because it ends in zeros.'], ['Hulle is gelyk.', 'They are equal.'], ['Mens kan nie sonder berekening sê nie.', 'You cannot tell without calculating.']], ['48 > 40 en 52 > 50, so die produk moet groter wees (2 496 teenoor 2 000).', '48 > 40 and 52 > 50, so the product must be bigger (2 496 versus 2 000).']),
    kn(4, ['ŉ Saal het 34 rye met 26 stoele elk. Daar word 120 stoele verwyder. Hoeveel bly oor?', 'A hall has 34 rows with 26 chairs each. 120 chairs are removed. How many are left?'], N(34 * 26 - 120), [N(1004), N(884), N(654)], ['34 × 26 = 884; 884 − 120 = 764.', '34 × 26 = 884; 884 − 120 = 764.']),
    kn(4, ['ŉ Taxi vervoer 15 passasiers teen R23 elk per rit. Dit doen 12 volle ritte per dag. Hoeveel verdien dit?', 'A taxi carries 15 passengers at R23 each per trip. It makes 12 full trips a day. How much does it take in?'], R(15 * 23 * 12), [R(345), R(3450), R(4040)], ['15 × 23 = R345 per rit; R345 × 12 = R4 140.', '15 × 23 = R345 per trip; R345 × 12 = R4 140.'], 'minibus'),
    k(4, ['Watter produk is gelyk aan 36 × 25 (dit is 900)?', 'Which product equals 36 × 25 (which is 900)?'], ['18 × 50', '18 × 50'], [['18 × 25', '18 × 25'], ['72 × 50', '72 × 50'], ['36 × 52', '36 × 52']], ['Halveer een faktor en verdubbel die ander: 18 × 50 = 900.', 'Halve one factor and double the other: 18 × 50 = 900.']),
    kn(5, ['Wat is 999 × 99? (Wenk: dit is 999 × 100 − 999.)', 'What is 999 × 99? (Hint: it is 999 × 100 − 999.)'], N(98901), [N(89901), N(98091), N(99891)], ['99 900 − 999 = 98 901.', '99 900 − 999 = 98 901.']),
    k(5, ['ŉ Leerder kry 92 880 vir 387 × 24. Wat sê ŉ skatting?', 'A learner gets 92 880 for 387 × 24. What does an estimate say?'], ['Dit is te groot: 400 × 25 = 10 000, so die antwoord is naby 10 000.', 'It is too big: 400 × 25 = 10 000, so the answer is near 10 000.'], [['Dit is reg, want 400 × 25 = 100 000.', 'It is right, because 400 × 25 = 100 000.'], ['Dit is te klein: dit moet naby 1 000 000 wees.', 'It is too small: it should be near 1 000 000.'], ['Skatting kan nie so ŉ antwoord toets nie.', 'An estimate cannot test an answer like this.']], ['400 × 25 = 10 000, so 92 880 is ongeveer tien keer te groot. Reg: 9 288.', '400 × 25 = 10 000, so 92 880 is about ten times too big. Correct: 9 288.']),
    k(5, ['Watter twee gedeeltelike produkte is reg vir 123 × 45?', 'Which two partial products are right for 123 × 45?'], ['615 en 4 920', '615 and 4 920'], [['615 en 492', '615 and 492'], ['1 230 en 4 920', '1 230 and 4 920'], ['492 en 6 150', '492 and 6 150']], ['123 × 5 = 615 en 123 × 40 = 4 920.', '123 × 5 = 615 and 123 × 40 = 4 920.']),
  ],
};

// ───────────────────────── Unit 32: long division ─────────────────────────

const DIV_BAR = `
${rect(40, 70, 250, 70, '#cfe8f7')}
<path d="M90 70 V140 M140 70 V140 M190 70 V140 M240 70 V140" fill="none" stroke="#333" stroke-width="1.5"/>
${rect(310, 70, 60, 70, '#ffe3a8')}
<path d="M330 70 V140 M350 70 V140" fill="none" stroke="#333" stroke-width="1.5"/>
<path d="M40 160 V170 H290 V160 M310 160 V170 H370 V160" fill="none" ${STROKE}/>
<path d="M40 56 V46 H370 V56" fill="none" ${STROKE}/>
`;

const U32: Unit = {
  id: 'maths-long-division',
  title: B('Langdeling', 'Long division'),
  blurb: B('Verdeel groot getalle in stukke en kry die antwoord én die res.', 'Break big numbers into chunks and find the answer and the remainder.'),
  pic: 'divide',
  ages: ['9-11'],
  pages: [
    {
      title: B('Deel en kyk wat oorbly', 'Divide and see what is left'),
      text: B(
        'Deling verdeel ŉ getal in gelyke groepe. In 756 ÷ 12 = 63 is 756 die deeltal (die getal wat verdeel word), 12 die deler (die grootte van elke groep) en 63 die kwosiënt (die antwoord).\n\nSoms pas die groepe nie presies nie. Dan bly daar ŉ res oor. 25 ÷ 4 = 6 res 1. Die res is altyd kleiner as die deler, anders kan nog ŉ groep gemaak word.',
        'Division splits a number into equal groups. In 756 ÷ 12 = 63, 756 is the dividend (the number that is shared), 12 is the divisor (the size of each group) and 63 is the quotient (the answer).\n\nSometimes the groups do not fit exactly. Then a remainder is left over. 25 ÷ 4 = 6 remainder 1. The remainder is always smaller than the divisor, otherwise one more group could be made.',
      ),
      pic: 'pie',
    },
    {
      title: B('Verdeel in brokke (chunking)', 'Dividing in chunks'),
      text: B(
        'Hoeveel keer pas 12 in 756? Neem eers ŉ groot brok weg. Ons weet 12 × 60 = 720.\n756 − 720 = 36.\nDie res van 36 is 12 × 3.\nTel die keer by: 60 + 3 = 63.\n\nBrokke kan verskillend wees (12 × 50, dan 12 × 10 …), die antwoord bly dieselfde. Die prent is nie op skaal nie.',
        'How many times does 12 fit into 756? First take away a big chunk. We know 12 × 60 = 720.\n756 − 720 = 36.\nThe leftover 36 is 12 × 3.\nAdd the times: 60 + 3 = 63.\n\nChunks may differ (12 × 50, then 12 × 10 …), the answer stays the same. The picture is not to scale.',
      ),
      diagram: {
        svg: DIV_BAR,
        parts: [
          { id: 'whole', x: 205, y: 46, name: B('756 altesaam', '756 altogether'), info: B('Die hele deeltal wat verdeel word.', 'The whole dividend that is being divided.') },
          { id: 'big', x: 165, y: 105, name: B('Brok van 720', 'Chunk of 720'), info: B('12 × 60 = 720. Elke vak is 12 × 10 = 120.', '12 × 60 = 720. Each section is 12 × 10 = 120.') },
          { id: 'sec', x: 65, y: 105, name: B('Een vak: 120', 'One section: 120'), info: B('Ses sulke vakke maak 720.', 'Six such sections make 720.') },
          { id: 'rest', x: 340, y: 105, name: B('Oor: 756 − 720 = 36', 'Left: 756 − 720 = 36'), info: B('36 is nog drie groepe van 12.', '36 is still three groups of 12.') },
          { id: 'groups', x: 340, y: 165, name: B('12 × 3 = 36', '12 × 3 = 36'), info: B('Dus 60 + 3 = 63 groepe.', 'So 60 + 3 = 63 groups.') },
        ],
      },
    },
    {
      title: B('Die langdelingsuitleg', 'The long-division layout'),
      text: B(
        'Langdeling doen dieselfde, syfer vir syfer. Kom ons deel 756 deur 12:\n1. Kyk na 75 (die eerste twee syfers). 12 × 6 = 72. Skryf 6 bo. 75 − 72 = 3.\n2. Bring die volgende syfer (6) af: 36.\n3. 12 × 3 = 36. Skryf 3 bo. 36 − 36 = 0.\n\nAntwoord: 63, geen res. Skat eerste: 12 gaan ongeveer 60 keer in 700.',
        'Long division does the same, digit by digit. Let us divide 756 by 12:\n1. Look at 75 (the first two digits). 12 × 6 = 72. Write 6 on top. 75 − 72 = 3.\n2. Bring down the next digit (6): 36.\n3. 12 × 3 = 36. Write 3 on top. 36 − 36 = 0.\n\nAnswer: 63, no remainder. Estimate first: 12 goes about 60 times into 700.',
      ),
      pic: 'pencil',
    },
    {
      title: B('Reste en kontrole', 'Remainders and checking'),
      text: B(
        'Kom ons doen 654 ÷ 45. Skat: 45 × 10 = 450, 45 × 15 = 675 is te veel, so die antwoord is 14. 45 × 14 = 630 en 654 − 630 = 24. Dus 14 res 24.\n\nKontroleer deur te vermenigvuldig en die res by te tel: 45 × 14 + 24 = 630 + 24 = 654 ✓.\n\nIs die res groter as of gelyk aan die deler? Dan is die antwoord te klein: probeer ŉ groter kwosiënt.',
        'Let us do 654 ÷ 45. Estimate: 45 × 10 = 450, 45 × 15 = 675 is too much, so the answer is 14. 45 × 14 = 630 and 654 − 630 = 24. So 14 remainder 24.\n\nCheck by multiplying and adding the remainder: 45 × 14 + 24 = 630 + 24 = 654 ✓.\n\nIs the remainder bigger than or equal to the divisor? Then the quotient is too small: try a bigger one.',
      ),
      pic: 'check-mark-button',
    },
    {
      title: B('Wat beteken die res?', 'What does the remainder mean?'),
      text: B(
        '875 speelgoed word in bokse van 48 gepak. 875 ÷ 48 = 18 res 11. Dit beteken 18 volle bokse en 11 speelgoed oor.\n\nDie konteks bepaal wat jy met die res doen. Moet jy alles vervoer? Dan het jy 19 bokse nodig (die laaste een is nie vol nie). Gaan jy net volle bokse verkoop? Dan is die antwoord 18.',
        '875 toys are packed in boxes of 48. 875 ÷ 48 = 18 remainder 11. That means 18 full boxes and 11 toys left over.\n\nThe context decides what you do with the remainder. Must everything be transported? Then you need 19 boxes (the last one is not full). Will you only sell full boxes? Then the answer is 18.',
      ),
      pic: 'teddy-bear',
      fun: B('Die woord "kwosiënt" kom van Latyn en beteken "hoeveel keer".', 'The word "quotient" comes from Latin and means "how many times".'),
    },
  ],
  asks: [
    k(1, ['In 756 ÷ 12 = 63, watter getal is die deler?', 'In 756 ÷ 12 = 63, which number is the divisor?'], ['12', '12'], [['756', '756'], ['63', '63'], ['720', '720']], ['Die deler is die getal waardeur ons deel.', 'The divisor is the number we divide by.']),
    kn(1, ['Wat is 12 × 60?', 'What is 12 × 60?'], '720', ['72', N(7200), '612'], ['12 × 6 = 72, dan ŉ 0 by.', '12 × 6 = 72, then add a 0.']),
    kn(1, ['756 − 720 = ?', '756 − 720 = ?'], '36', ['46', '26', '124'], ['756 − 700 = 56; 56 − 20 = 36.', '756 − 700 = 56; 56 − 20 = 36.']),
    k(1, ['Die res by deling moet altyd kleiner wees as watter getal?', 'The remainder in a division must always be smaller than which number?'], ['Die deler', 'The divisor'], [['Die kwosiënt', 'The quotient'], ['Die deeltal', 'The dividend'], ['10', '10']], ['Was die res so groot soos die deler, kon nog ŉ groep gemaak word.', 'If the remainder were as big as the divisor, one more group could be made.']),
    kn(2, ['Bereken 756 ÷ 12.', 'Work out 756 ÷ 12.'], '63', ['603', '73', '53'], ['12 × 63 = 720 + 36 = 756.', '12 × 63 = 720 + 36 = 756.']),
    k(2, ['Wat is 654 ÷ 45?', 'What is 654 ÷ 45?'], ['14 res 24', '14 remainder 24'], [['14 res 34', '14 remainder 34'], ['13 res 69', '13 remainder 69'], ['15 res 21', '15 remainder 21']], ['45 × 14 = 630 en 654 − 630 = 24.', '45 × 14 = 630 and 654 − 630 = 24.']),
    kn(2, ['Bereken 4 536 ÷ 18.', 'Work out 4 536 ÷ 18.'], '252', ['242', '262', '25'], ['18 × 250 = 4 500 en 18 × 2 = 36; so 252.', '18 × 250 = 4 500 and 18 × 2 = 36; so 252.']),
    kn(2, ['875 speelgoed word in bokse van 48 gepak. Hoeveel volle bokse is dit?', '875 toys are packed in boxes of 48. How many full boxes are there?'], '18', ['19', '180', '11'], ['48 × 18 = 864; 48 × 19 = 912 is te veel.', '48 × 18 = 864; 48 × 19 = 912 is too many.'], 'package'),
    kn(2, ['875 speelgoed word in bokse van 48 gepak. Hoeveel speelgoed bly oor?', '875 toys are packed in boxes of 48. How many toys are left over?'], '11', ['18', '864', '12'], ['875 − 864 = 11.', '875 − 864 = 11.'], 'package'),
    k(2, ['Hoe kontroleer jy dat 654 ÷ 45 = 14 res 24?', 'How do you check that 654 ÷ 45 = 14 remainder 24?'], ['45 × 14 + 24 = 654', '45 × 14 + 24 = 654'], [['45 × 14 − 24 = 606', '45 × 14 − 24 = 606'], ['45 × 24 + 14 = 1 094', '45 × 24 + 14 = 1 094'], ['45 + 14 + 24 = 83', '45 + 14 + 24 = 83']], ['Deler × kwosiënt + res moet die deeltal gee.', 'Divisor × quotient + remainder must give the dividend.']),
    k(3, ['24 × 30 = 720 en 24 × 40 = 960. Tussen watter twee getalle lê 936 ÷ 24?', '24 × 30 = 720 and 24 × 40 = 960. Between which two numbers does 936 ÷ 24 lie?'], ['30 en 40', '30 and 40'], [['20 en 30', '20 and 30'], ['40 en 50', '40 and 50'], ['9 en 10', '9 and 10']], ['936 lê tussen 720 en 960, so die antwoord lê tussen 30 en 40.', '936 lies between 720 and 960, so the answer lies between 30 and 40.']),
    kn(3, ['Bereken 936 ÷ 24.', 'Work out 936 ÷ 24.'], '39', ['49', '36', '29'], ['24 × 40 = 960; 960 − 24 = 936, so 40 − 1 = 39.', '24 × 40 = 960; 960 − 24 = 936, so 40 − 1 = 39.']),
    kn(3, ['1 500 velle papier word in pakkies van 25 gepak. Hoeveel pakkies?', '1 500 sheets of paper are packed in packs of 25. How many packs?'], '60', ['6', '600', '75'], ['25 × 60 = 1 500.', '25 × 60 = 1 500.'], 'page-facing-up'),
    kn(3, ['Bereken 3 000 ÷ 12.', 'Work out 3 000 ÷ 12.'], '250', ['25', N(2500), '360'], ['12 × 250 = 3 000 (12 × 25 = 300).', '12 × 250 = 3 000 (12 × 25 = 300).']),
    kn(3, ['Bereken 2 304 ÷ 16.', 'Work out 2 304 ÷ 16.'], '144', ['134', '154', '164'], ['16 × 100 = 1 600; 2 304 − 1 600 = 704; 16 × 44 = 704. Dus 144.', '16 × 100 = 1 600; 2 304 − 1 600 = 704; 16 × 44 = 704. So 144.']),
    kn(3, ['925 leerders gaan op ŉ uitstappie. Elke bus vervoer 35. Hoeveel busse is minstens nodig?', '925 learners go on a trip. Each bus carries 35. At least how many buses are needed?'], '27', ['26', '28', '15'], ['925 ÷ 35 = 26 res 15. Die 15 oorblywende leerders het nog ŉ bus nodig: 27.', '925 ÷ 35 = 26 remainder 15. The 15 learners left need one more bus: 27.'], 'bus'),
    k(4, ['ŉ Leerder sê 2 000 ÷ 25 = 80 res 5. Is dit moontlik?', 'A learner says 2 000 ÷ 25 = 80 remainder 5. Is that possible?'], ['Nee; 25 × 80 = 2 000, so die res moet 0 wees.', 'No; 25 × 80 = 2 000, so the remainder must be 0.'], [['Ja; 5 is kleiner as 25.', 'Yes; 5 is smaller than 25.'], ['Ja; 80 × 25 = 2 005.', 'Yes; 80 × 25 = 2 005.'], ['Nee; die res moet 25 wees.', 'No; the remainder must be 25.']], ['25 × 80 = 2 000 presies. Daar is niks oor nie.', '25 × 80 = 2 000 exactly. Nothing is left.']),
    kn(4, ['ŉ Boer het 1 850 kg mielies. Dit word in sakke van 25 kg gepak en elke sak verkoop vir R60. Hoeveel geld kry hy?', 'A farmer has 1 850 kg of maize. It is packed in 25 kg bags and each bag sells for R60. How much money does he get?'], R(1850 / 25 * 60), [R(44400), R(4040), R(4450)], ['1 850 ÷ 25 = 74 sakke; 74 × R60 = R4 440.', '1 850 ÷ 25 = 74 bags; 74 × R60 = R4 440.'], 'ear-of-corn'),
    k(4, ['Watter deling het ŉ res?', 'Which division has a remainder?'], ['840 ÷ 16', '840 ÷ 16'], [['840 ÷ 12', '840 ÷ 12'], ['840 ÷ 24', '840 ÷ 24'], ['840 ÷ 35', '840 ÷ 35']], ['16 × 52 = 832, so 840 ÷ 16 = 52 res 8. Die ander gaan presies: 70, 35 en 24.', '16 × 52 = 832, so 840 ÷ 16 = 52 remainder 8. The others go exactly: 70, 35 and 24.']),
    k(4, ['Sonder om te bereken: 7 200 ÷ 12 is … 7 200 ÷ 24.', 'Without calculating: 7 200 ÷ 12 is … 7 200 ÷ 24.'], ['twee keer so groot soos', 'twice as big as'], [['die helfte van', 'half of'], ['dieselfde as', 'the same as'], ['12 meer as', '12 more than']], ['ʼN deler wat dubbel so groot is, gee ŉ antwoord wat half so groot is (600 teenoor 300).', 'A divisor that is twice as big gives an answer half as big (600 versus 300).']),
    k(4, ['ŉ Leerder reken 654 ÷ 45 = 13 res 69. Wat het skeefgeloop?', 'A learner works out 654 ÷ 45 = 13 remainder 69. What went wrong?'], ['Die res 69 is groter as 45, so nog ŉ 45 pas in: 14 res 24.', 'The remainder 69 is bigger than 45, so another 45 fits: 14 remainder 24.'], [['45 × 13 is nie 585 nie.', '45 × 13 is not 585.'], ['Die res moet altyd 0 wees.', 'The remainder must always be 0.'], ['Sy moes 654 met 45 vermenigvuldig.', 'She had to multiply 654 by 45.']], ['45 × 13 = 585 en 654 − 585 = 69. Maar 69 > 45, dus kan nog ŉ 45 afgetrek word.', '45 × 13 = 585 and 654 − 585 = 69. But 69 > 45, so another 45 can be taken away.']),
    kn(5, ['ŉ Skool kry R4 875 deur koekies teen R15 elk te verkoop. Hoeveel koekies is verkoop?', 'A school raises R4 875 by selling cupcakes at R15 each. How many cupcakes were sold?'], '325', ['315', N(3250), '335'], ['15 × 300 = 4 500; 4 875 − 4 500 = 375; 15 × 25 = 375. Dus 325.', '15 × 300 = 4 500; 4 875 − 4 500 = 375; 15 × 25 = 375. So 325.'], 'cupcake'),
    kn(5, ['ŉ Bakkery bak 1 550 broodjies en pak hulle in sakkies van 12. Net volle sakkies word verkoop teen R18 elk. Hoeveel geld kry hulle?', 'A bakery bakes 1 550 rolls and packs them in bags of 12. Only full bags are sold, at R18 each. How much money do they get?'], R(129 * 18), [R(2340), R(2232), R(1550)], ['1 550 ÷ 12 = 129 res 2; 129 × R18 = R2 322.', '1 550 ÷ 12 = 129 remainder 2; 129 × R18 = R2 322.'], 'bread'),
    k(5, ['Wat gebeur met die kwosiënt as jy die deeltal én die deler verdubbel (bv. 240 ÷ 12 en 480 ÷ 24)?', 'What happens to the quotient if you double both the dividend and the divisor (e.g. 240 ÷ 12 and 480 ÷ 24)?'], ['Dit bly dieselfde.', 'It stays the same.'], [['Dit verdubbel.', 'It doubles.'], ['Dit word half.', 'It halves.'], ['Dit word vier keer soveel.', 'It becomes four times as big.']], ['240 ÷ 12 = 20 en 480 ÷ 24 = 20. Groepe wat dubbel so groot is, is half so baie.', '240 ÷ 12 = 20 and 480 ÷ 24 = 20. Groups twice as big make half as many.']),
  ],
};

// ───────────────────────── Unit 33: factors and multiples ─────────────────────────

/** a factor rainbow: dots in a row and arcs joining the factor pairs of 24 */
const rainbow = () => {
  const xs = [45, 90, 135, 180, 225, 270, 315, 360];
  const y = 235;
  const arcs = [[0, 7], [1, 6], [2, 5], [3, 4]];
  const cols = ['#cfe8f7', '#ffe3a8', '#d5ecc2', '#f6b8c6'];
  let s = '';
  arcs.forEach(([i, j], n) => {
    const r = (xs[j] - xs[i]) / 2;
    s += `<path d="M${xs[i]} ${y} A${r} ${r} 0 0 1 ${xs[j]} ${y} Z" fill="${cols[n]}" ${STROKE}/>`;
  });
  xs.forEach((x) => (s += `<circle cx="${x}" cy="${y}" r="8" fill="#fff" ${STROKE}/>`));
  return s;
};
const RAINBOW_PARTS = [
  { id: 'a1', x: 202, y: 235 - 157, name: B('1 × 24', '1 × 24'), info: B('Die buitenste boog: 1 en 24 is ŉ faktorpaar.', 'The outer arc: 1 and 24 are a factor pair.') },
  { id: 'a2', x: 202, y: 235 - 112, name: B('2 × 12', '2 × 12'), info: B('2 × 12 = 24.', '2 × 12 = 24.') },
  { id: 'a3', x: 202, y: 235 - 67, name: B('3 × 8', '3 × 8'), info: B('3 × 8 = 24.', '3 × 8 = 24.') },
  { id: 'a4', x: 202, y: 235 - 22, name: B('4 × 6', '4 × 6'), info: B('Die binneste boog: 4 en 6 lê naaste aan mekaar.', 'The inner arc: 4 and 6 lie closest together.') },
  { id: 'dot1', x: 45, y: 235, name: B('Kleinste faktor: 1', 'Smallest factor: 1'), info: B('1 is ŉ faktor van elke getal.', '1 is a factor of every number.') },
  { id: 'dot24', x: 360, y: 235, name: B('Grootste faktor: 24', 'Largest factor: 24'), info: B('Elke getal is ŉ faktor van homself.', 'Every number is a factor of itself.') },
];

/** a 10 × 5 grid of 1..50, multiples of 6 blue, of 8 yellow, of both green */
const multGrid = () => {
  let s = '';
  for (let n = 1; n <= 50; n++) {
    const c = (n - 1) % 10;
    const r = Math.floor((n - 1) / 10);
    const m6 = n % 6 === 0;
    const m8 = n % 8 === 0;
    const fill = m6 && m8 ? '#9bd9a4' : m6 ? '#cfe8f7' : m8 ? '#ffe3a8' : '#fff';
    s += rect(20 + c * 36, 50 + r * 36, 36, 36, fill, 'stroke-width="1.5"');
  }
  return s;
};
const cell = (n: number): [number, number] => [20 + ((n - 1) % 10) * 36 + 18, 50 + Math.floor((n - 1) / 10) * 36 + 18];

const U33: Unit = {
  id: 'maths-factors-multiples',
  title: B('Faktore en veelvoude', 'Factors and multiples'),
  blurb: B('Vind alle faktore, die HGF en KGV, en leer hoe jy sonder deling sien of ŉ getal deelbaar is.', 'Find all the factors, the HCF and LCM, and see without dividing whether a number is divisible.'),
  pic: 'link',
  ages: ['9-11'],
  pages: [
    {
      title: B('Faktore: getalle wat presies deel', 'Factors: numbers that divide exactly'),
      text: B(
        'ŉ Faktor van ŉ getal deel dit presies, sonder res. 6 is ŉ faktor van 36, want 36 ÷ 6 = 6. Faktore kom in pare: 1 × 36, 2 × 18, 3 × 12, 4 × 9 en 6 × 6.\n\nDie faktore van 36 is dus 1, 2, 3, 4, 6, 9, 12, 18 en 36. Om almal te vind, toets 1, 2, 3 … in volgorde, en stop wanneer die pare ontmoet.',
        'A factor of a number divides it exactly, with no remainder. 6 is a factor of 36, because 36 ÷ 6 = 6. Factors come in pairs: 1 × 36, 2 × 18, 3 × 12, 4 × 9 and 6 × 6.\n\nSo the factors of 36 are 1, 2, 3, 4, 6, 9, 12, 18 and 36. To find them all, test 1, 2, 3 … in order, and stop when the pairs meet.',
      ),
      pic: 'puzzle-piece',
    },
    {
      title: B('Die faktorreënboog', 'The factor rainbow'),
      text: B(
        'Skryf die faktore van 24 in volgorde: 1, 2, 3, 4, 6, 8, 12, 24. Verbind die eerste met die laaste, die tweede met die een voor laaste, ensovoorts. Elke boog is ŉ faktorpaar en alle pare het 24 as produk.\n\nOns noem dit ŉ reënboog. As die twee punte van ŉ boog dieselfde getal is (soos 6 × 6), het die getal ŉ vierkantsgetal-eienskap.',
        'Write the factors of 24 in order: 1, 2, 3, 4, 6, 8, 12, 24. Join the first with the last, the second with the second last, and so on. Each arc is a factor pair, and every pair has 24 as its product.\n\nThis is called a rainbow. If the two ends of an arc would be the same number (like 6 × 6), the number is a square number.',
      ),
      diagram: {
        svg: rainbow(),
        parts: RAINBOW_PARTS,
      },
      fun: B('Vierkantsgetalle soos 36 en 49 het ŉ onewe aantal faktore, want een faktor pas by homself.', 'Square numbers like 36 and 49 have an odd number of factors, because one factor pairs with itself.'),
    },
    {
      title: B('Veelvoude, GGF en KGV', 'Multiples, HCF and LCM'),
      text: B(
        'ŉ Veelvoud is wat jy kry as jy ŉ getal met 1, 2, 3 … vermenigvuldig. Veelvoude van 6: 6, 12, 18, 24 … Veelvoude van 8: 8, 16, 24, 32 …\n\n24 en 48 is albei veelvoude van 6 én van 8: gemeenskaplike veelvoude. Die kleinste is die kleinste gemeenskaplike veelvoud (KGV) = 24.\n\nGemeenskaplike faktore van 18 en 30 is 1, 2, 3 en 6. Die grootste is die grootste gemeenskaplike faktor (GGF) = 6.',
        'A multiple is what you get when you multiply a number by 1, 2, 3 … Multiples of 6: 6, 12, 18, 24 … Multiples of 8: 8, 16, 24, 32 …\n\n24 and 48 are multiples of both 6 and 8: common multiples. The smallest is the lowest common multiple (LCM) = 24.\n\nCommon factors of 18 and 30 are 1, 2, 3 and 6. The biggest is the highest common factor (HCF) = 6.',
      ),
      diagram: {
        svg: multGrid(),
        parts: [
          { id: 'm6', x: cell(6)[0], y: cell(6)[1], name: B('6: eerste veelvoud van 6', '6: first multiple of 6'), info: B('Blou blokkies is veelvoude van 6.', 'Blue blocks are multiples of 6.') },
          { id: 'm8', x: cell(8)[0], y: cell(8)[1], name: B('8: eerste veelvoud van 8', '8: first multiple of 8'), info: B('Geel blokkies is veelvoude van 8.', 'Yellow blocks are multiples of 8.') },
          { id: 'both24', x: cell(24)[0], y: cell(24)[1], name: B('24: die KGV', '24: the LCM'), info: B('Groen: veelvoud van albei. 24 is die eerste, dus die KGV van 6 en 8.', 'Green: a multiple of both. 24 is the first, so the LCM of 6 and 8.') },
          { id: 'both48', x: cell(48)[0], y: cell(48)[1], name: B('48: nog ŉ gemeenskaplike veelvoud', '48: another common multiple'), info: B('48 = 2 × 24. Gemeenskaplike veelvoude is self veelvoude van die KGV.', '48 = 2 × 24. Common multiples are themselves multiples of the LCM.') },
          { id: 'm30', x: cell(30)[0], y: cell(30)[1], name: B('30: net ŉ veelvoud van 6', '30: only a multiple of 6'), info: B('30 is nie in die 8-tafel nie.', '30 is not in the 8 times table.') },
        ],
      },
    },
    {
      title: B('Deelbaarheidsreëls', 'Divisibility rules'),
      text: B(
        'Jy kan sien of ŉ getal deelbaar is, sonder om te deel:\n• Deur 2: laaste syfer is 0, 2, 4, 6 of 8.\n• Deur 5: laaste syfer is 0 of 5. Deur 10: laaste syfer is 0.\n• Deur 4: die laaste twee syfers is deur 4 deelbaar (1 324: 24 ÷ 4 = 6).\n• Deur 3: die syfersom is deur 3 deelbaar (4 572: 4+5+7+2 = 18).\n• Deur 9: die syfersom is deur 9 deelbaar (18 ✓).\n• Deur 6: deelbaar deur 2 én 3.',
        'You can see whether a number is divisible without dividing:\n• By 2: the last digit is 0, 2, 4, 6 or 8.\n• By 5: the last digit is 0 or 5. By 10: the last digit is 0.\n• By 4: the last two digits are divisible by 4 (1 324: 24 ÷ 4 = 6).\n• By 3: the digit sum is divisible by 3 (4 572: 4+5+7+2 = 18).\n• By 9: the digit sum is divisible by 9 (18 ✓).\n• By 6: divisible by both 2 and 3.',
      ),
      pic: 'light-bulb',
    },
    {
      title: B('Wanneer ontmoet hulle weer?', 'When do they meet again?'),
      text: B(
        'Bus A vertrek elke 12 minute en bus B elke 18 minute. Om 08:00 vertrek hulle saam. Wanneer weer?\n\nVeelvoude van 12: 12, 24, 36, 48 …\nVeelvoude van 18: 18, 36, 54 …\nDie KGV is 36, dus om 08:36.\n\nDie GGF help weer wanneer jy dinge in gelyke groepe wil sny of pak: 24 rooi en 36 blou krale kan in hoogstens 12 identiese groepe verdeel word.',
        'Bus A leaves every 12 minutes and bus B every 18 minutes. At 08:00 they leave together. When next?\n\nMultiples of 12: 12, 24, 36, 48 …\nMultiples of 18: 18, 36, 54 …\nThe LCM is 36, so at 08:36.\n\nThe HCF helps when you want to cut or pack things into equal groups: 24 red and 36 blue beads can be split into at most 12 identical groups.',
      ),
      pic: 'bus',
    },
  ],
  asks: [
    k(1, ['Watter lys wys al die faktore van 12?', 'Which list shows all the factors of 12?'], ['1, 2, 3, 4, 6, 12', '1, 2, 3, 4, 6, 12'], [['2, 4, 6, 12', '2, 4, 6, 12'], ['1, 2, 3, 6, 12', '1, 2, 3, 6, 12'], ['1, 2, 4, 6, 12', '1, 2, 4, 6, 12']], ['1 × 12, 2 × 6, 3 × 4.', '1 × 12, 2 × 6, 3 × 4.']),
    kn(1, ['Watter getal is ŉ faktor van 36?', 'Which number is a factor of 36?'], '9', ['5', '7', '10'], ['36 ÷ 9 = 4, geen res.', '36 ÷ 9 = 4, no remainder.']),
    kn(1, ['Watter getal is ŉ veelvoud van 8?', 'Which number is a multiple of 8?'], '56', ['18', '52', '60'], ['8 × 7 = 56.', '8 × 7 = 56.']),
    kn(1, ['Watter getal is deur 5 deelbaar?', 'Which number is divisible by 5?'], N(1235), [N(1234), N(1236), N(1238)], ['Dit eindig op 5.', 'It ends in 5.']),
    kn(2, ['Hoeveel faktore het 36?', 'How many factors does 36 have?'], '9', ['8', '10', '6'], ['1, 2, 3, 4, 6, 9, 12, 18, 36: nege.', '1, 2, 3, 4, 6, 9, 12, 18, 36: nine.']),
    kn(2, ['Wat is die GGF (grootste gemeenskaplike faktor) van 18 en 30?', 'What is the HCF (highest common factor) of 18 and 30?'], '6', ['3', '9', '90'], ['Faktore van 18: 1, 2, 3, 6, 9, 18. Van 30: 1, 2, 3, 5, 6, 10, 15, 30. Grootste gemeenskaplik: 6.', 'Factors of 18: 1, 2, 3, 6, 9, 18. Of 30: 1, 2, 3, 5, 6, 10, 15, 30. Largest in common: 6.']),
    kn(2, ['Wat is die KGV (kleinste gemeenskaplike veelvoud) van 6 en 8?', 'What is the LCM (lowest common multiple) of 6 and 8?'], '24', ['48', '14', '12'], ['Veelvoude van 6: 6, 12, 18, 24. Van 8: 8, 16, 24. Eerste gemeenskaplike: 24.', 'Multiples of 6: 6, 12, 18, 24. Of 8: 8, 16, 24. First in common: 24.']),
    kn(2, ['Watter getal is deur 3 deelbaar?', 'Which number is divisible by 3?'], N(4572), [N(4571), N(4573), N(4574)], ['4 + 5 + 7 + 2 = 18, en 18 is deur 3 deelbaar.', '4 + 5 + 7 + 2 = 18, and 18 is divisible by 3.']),
    kn(2, ['Watter getal is deur 9 deelbaar?', 'Which number is divisible by 9?'], N(2358), [N(2359), N(2357), N(2360)], ['2 + 3 + 5 + 8 = 18, deur 9 deelbaar.', '2 + 3 + 5 + 8 = 18, divisible by 9.']),
    kn(2, ['Watter getal is deur 4 deelbaar?', 'Which number is divisible by 4?'], N(1324), [N(1322), N(1326), N(1334)], ['Die laaste twee syfers, 24, is deur 4 deelbaar.', 'The last two digits, 24, are divisible by 4.']),
    kn(3, ['Watter getal is deur 6 deelbaar?', 'Which number is divisible by 6?'], N(5124), [N(5125), N(5122), N(5126)], ['5 124 is ewe en die syfersom is 12 (deur 3 deelbaar).', '5 124 is even and its digit sum is 12 (divisible by 3).']),
    kn(3, ['Wat is die GGF van 24 en 36?', 'What is the HCF of 24 and 36?'], '12', ['6', '24', '72'], ['Gemeenskaplike faktore: 1, 2, 3, 4, 6, 12. Grootste: 12.', 'Common factors: 1, 2, 3, 4, 6, 12. Largest: 12.']),
    kn(3, ['Wat is die KGV van 4 en 10?', 'What is the LCM of 4 and 10?'], '20', ['40', '14', '2'], ['Veelvoude van 10: 10, 20. 20 is deur 4 deelbaar.', 'Multiples of 10: 10, 20. 20 is divisible by 4.']),
    k(3, ['Bus A vertrek elke 12 min en bus B elke 18 min. Hulle vertrek saam om 08:00. Wanneer vertrek hulle weer saam?', 'Bus A leaves every 12 min and bus B every 18 min. They leave together at 08:00. When do they next leave together?'], ['08:36', '08:36'], [['08:24', '08:24'], ['08:54', '08:54'], ['09:00', '09:00']], ['KGV van 12 en 18 is 36 minute.', 'The LCM of 12 and 18 is 36 minutes.'], 'bus'),
    kn(3, ['Hoeveel veelvoude van 7 is daar van 1 tot 50?', 'How many multiples of 7 are there from 1 to 50?'], '7', ['6', '8', '5'], ['7, 14, 21, 28, 35, 42, 49: sewe.', '7, 14, 21, 28, 35, 42, 49: seven.']),
    k(3, ['Watter een is NIE ŉ faktorpaar van 36 nie?', 'Which one is NOT a factor pair of 36?'], ['5 × 7', '5 × 7'], [['4 × 9', '4 × 9'], ['3 × 12', '3 × 12'], ['2 × 18', '2 × 18']], ['5 × 7 = 35, nie 36 nie.', '5 × 7 = 35, not 36.']),
    k(4, ['Watter getal het ŉ onewe aantal faktore?', 'Which number has an odd number of factors?'], ['25', '25'], [['20', '20'], ['30', '30'], ['32', '32']], ['25 = 5 × 5 is ŉ vierkantsgetal: 1, 5, 25 (drie faktore). Die ander het 6, 8 en 6.', '25 = 5 × 5 is a square number: 1, 5, 25 (three factors). The others have 6, 8 and 6.']),
    k(4, ['Mnr. Dlamini wil 3 483 appels in kratte van 9 pak sonder oorskiet. Is dit moontlik?', 'Mr Dlamini wants to pack 3 483 apples in crates of 9 with none left over. Is it possible?'], ['Ja: die syfersom is 18, en 18 is deur 9 deelbaar.', 'Yes: the digit sum is 18, and 18 is divisible by 9.'], [['Nee: ŉ onewe getal kan nie deur 9 gedeel word nie.', 'No: an odd number cannot be divided by 9.'], ['Nee: die syfersom 18 is nie deur 9 deelbaar nie.', 'No: the digit sum 18 is not divisible by 9.'], ['Ja: dit is deur 3 deelbaar, en dit is genoeg.', 'Yes: it is divisible by 3, and that is enough.']], ['3 + 4 + 8 + 3 = 18. 3 483 ÷ 9 = 387.', '3 + 4 + 8 + 3 = 18. 3 483 ÷ 9 = 387.'], 'red-apple'),
    k(4, ['Watter paar getalle het ŉ GGF van 6?', 'Which pair of numbers has an HCF of 6?'], ['12 en 18', '12 and 18'], [['12 en 24', '12 and 24'], ['9 en 15', '9 and 15'], ['8 en 20', '8 and 20']], ['Hul GGF’s is 6, 12, 3 en 4 onderskeidelik.', 'Their HCFs are 6, 12, 3 and 4 respectively.']),
    kn(4, ['Sipho het 24 rooi en 36 blou krale. Hy maak identiese armbande met al die krale. Wat is die grootste aantal armbande?', 'Sipho has 24 red and 36 blue beads. He makes identical bracelets using all the beads. What is the greatest number of bracelets?'], '12', ['6', '24', '72'], ['GGF van 24 en 36 is 12; elke armband kry 2 rooi en 3 blou krale.', 'The HCF of 24 and 36 is 12; each bracelet gets 2 red and 3 blue beads.'], 'prayer-beads'),
    kn(4, ['Twee ligte flits, een elke 15 s en een elke 20 s. Hulle flits nou saam. Na hoeveel sekondes flits hulle weer saam?', 'Two lights flash, one every 15 s and one every 20 s. They flash together now. After how many seconds do they next flash together?'], '60', ['5', '35', '300'], ['KGV van 15 en 20 is 60.', 'The LCM of 15 and 20 is 60.'], 'light-bulb'),
    k(5, ['ŉ Getal is deur 4 én deur 6 deelbaar. Deur watter van hierdie MOET dit ook deelbaar wees?', 'A number is divisible by both 4 and 6. Which of these MUST it also be divisible by?'], ['12', '12'], [['24', '24'], ['8', '8'], ['18', '18']], ['Dit is ŉ gemeenskaplike veelvoud van 4 en 6, dus ŉ veelvoud van hul KGV, 12. Maar 12 self is nie deur 24, 8 of 18 deelbaar nie.', 'It is a common multiple of 4 and 6, so a multiple of their LCM, 12. But 12 itself is not divisible by 24, 8 or 18.']),
    kn(5, ['Wat is die kleinste getal wat deur 2, 3, 4, 5 én 6 deelbaar is?', 'What is the smallest number divisible by 2, 3, 4, 5 and 6?'], '60', ['30', '120', '12'], ['Dit moet deur 4 en 5 en 3 deelbaar wees: 4 × 3 × 5 = 60. 30 is nie deur 4 deelbaar nie.', 'It must be divisible by 4, 5 and 3: 4 × 3 × 5 = 60. 30 is not divisible by 4.']),
    kn(5, ['Hoeveel faktore het 48?', 'How many factors does 48 have?'], '10', ['8', '9', '12'], ['1, 2, 3, 4, 6, 8, 12, 16, 24, 48: tien. (Dis nie ŉ vierkantsgetal nie, dus ŉ ewe aantal.)', '1, 2, 3, 4, 6, 8, 12, 16, 24, 48: ten. (It is not a square number, so the count is even.)']),
  ],
};
