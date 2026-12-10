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
    k(4, ['Sonder om te bereken: 7 200 ÷ 12 is … 7 200 ÷ 24.', 'Without calculating: 7 200 ÷ 12 is … 7 200 ÷ 24.'], ['twee keer so groot soos', 'twice as big as'], [['die helfte van', 'half of'], ['dieselfde as', 'the same as'], ['12 meer as', '12 more than']], ['ŉ deler wat dubbel so groot is, gee ŉ antwoord wat half so groot is (600 teenoor 300).', 'A divisor that is twice as big gives an answer half as big (600 versus 300).']),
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
        'Skryf die faktore van 24 in volgorde: 1, 2, 3, 4, 6, 8, 12, 24. Verbind die eerste met die laaste, die tweede met die een voor laaste, ensovoorts. Elke boog is ŉ faktorpaar en alle pare het 24 as produk.\n\nOns noem dit ŉ reënboog. As die twee punte van ŉ boog dieselfde getal sou wees (soos 6 × 6), is die getal ŉ vierkantsgetal.',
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
        'ŉ Veelvoud is wat jy kry as jy ŉ getal met 1, 2, 3 … vermenigvuldig. Veelvoude van 6: 6, 12, 18, 24 … Veelvoude van 8: 8, 16, 24, 32 …\n\n24 en 48 is albei veelvoude van 6 én van 8: gemene veelvoude. Die kleinste is die kleinste gemene veelvoud (KGV) = 24.\n\nGemeenskaplike faktore van 18 en 30 is 1, 2, 3 en 6. Die grootste is die grootste gemene faktor (GGF) = 6.',
        'A multiple is what you get when you multiply a number by 1, 2, 3 … Multiples of 6: 6, 12, 18, 24 … Multiples of 8: 8, 16, 24, 32 …\n\n24 and 48 are multiples of both 6 and 8: common multiples. The smallest is the lowest common multiple (LCM) = 24.\n\nCommon factors of 18 and 30 are 1, 2, 3 and 6. The biggest is the highest common factor (HCF) = 6.',
      ),
      diagram: {
        svg: multGrid(),
        parts: [
          { id: 'm6', x: cell(6)[0], y: cell(6)[1], name: B('6: eerste veelvoud van 6', '6: first multiple of 6'), info: B('Blou blokkies is veelvoude van 6.', 'Blue blocks are multiples of 6.') },
          { id: 'm8', x: cell(8)[0], y: cell(8)[1], name: B('8: eerste veelvoud van 8', '8: first multiple of 8'), info: B('Geel blokkies is veelvoude van 8.', 'Yellow blocks are multiples of 8.') },
          { id: 'both24', x: cell(24)[0], y: cell(24)[1], name: B('24: die KGV', '24: the LCM'), info: B('Groen: veelvoud van albei. 24 is die eerste, dus die KGV van 6 en 8.', 'Green: a multiple of both. 24 is the first, so the LCM of 6 and 8.') },
          { id: 'both48', x: cell(48)[0], y: cell(48)[1], name: B('48: nog ŉ gemene veelvoud', '48: another common multiple'), info: B('48 = 2 × 24. Gemeenskaplike veelvoude is self veelvoude van die KGV.', '48 = 2 × 24. Common multiples are themselves multiples of the LCM.') },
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
    kn(2, ['Wat is die GGF (grootste gemene faktor) van 18 en 30?', 'What is the HCF (highest common factor) of 18 and 30?'], '6', ['3', '9', '90'], ['Faktore van 18: 1, 2, 3, 6, 9, 18. Van 30: 1, 2, 3, 5, 6, 10, 15, 30. Grootste gemene: 6.', 'Factors of 18: 1, 2, 3, 6, 9, 18. Of 30: 1, 2, 3, 5, 6, 10, 15, 30. Largest in common: 6.']),
    kn(2, ['Wat is die KGV (kleinste gemene veelvoud) van 6 en 8?', 'What is the LCM (lowest common multiple) of 6 and 8?'], '24', ['48', '14', '12'], ['Veelvoude van 6: 6, 12, 18, 24. Van 8: 8, 16, 24. Eerste gemene: 24.', 'Multiples of 6: 6, 12, 18, 24. Of 8: 8, 16, 24. First in common: 24.']),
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
    k(5, ['ŉ Getal is deur 4 én deur 6 deelbaar. Deur watter van hierdie MOET dit ook deelbaar wees?', 'A number is divisible by both 4 and 6. Which of these MUST it also be divisible by?'], ['12', '12'], [['24', '24'], ['8', '8'], ['18', '18']], ['Dit is ŉ gemene veelvoud van 4 en 6, dus ŉ veelvoud van hul KGV, 12. Maar 12 self is nie deur 24, 8 of 18 deelbaar nie.', 'It is a common multiple of 4 and 6, so a multiple of their LCM, 12. But 12 itself is not divisible by 24, 8 or 18.']),
    kn(5, ['Wat is die kleinste getal wat deur 2, 3, 4, 5 én 6 deelbaar is?', 'What is the smallest number divisible by 2, 3, 4, 5 and 6?'], '60', ['30', '120', '12'], ['Dit moet deur 4 en 5 en 3 deelbaar wees: 4 × 3 × 5 = 60. 30 is nie deur 4 deelbaar nie.', 'It must be divisible by 4, 5 and 3: 4 × 3 × 5 = 60. 30 is not divisible by 4.']),
    kn(5, ['Hoeveel faktore het 48?', 'How many factors does 48 have?'], '10', ['8', '9', '12'], ['1, 2, 3, 4, 6, 8, 12, 16, 24, 48: tien. (Dis nie ŉ vierkantsgetal nie, dus ŉ ewe aantal.)', '1, 2, 3, 4, 6, 8, 12, 16, 24, 48: ten. (It is not a square number, so the count is even.)']),
  ],
};

// ───────────────────────── Unit 34: mixed numbers and fractions of amounts ─────────────────────────

const FRACTION_BAR = `
${rect(40, 100, 80, 60, '#ffd6a5')}${rect(120, 100, 80, 60, '#ffd6a5')}${rect(200, 100, 80, 60, '#ffd6a5')}${rect(280, 100, 80, 60, '#fff')}
<path d="M40 88 V78 H360 V88 M200 78 V70" fill="none" ${STROKE}/>
<path d="M40 172 V182 H280 V172" fill="none" ${STROKE}/>
`;

const U34: Unit = {
  id: 'maths-fractions-amounts',
  title: B('Gemengde getalle en breuke van hoeveelhede', 'Mixed numbers and fractions of amounts'),
  blurb: B('Vind 3/4 van 120, skakel tussen onegte breuke en gemengde getalle, en los winkel-probleme op.', 'Find 3/4 of 120, switch between improper fractions and mixed numbers, and solve shopping problems.'),
  pic: 'chocolate-bar',
  ages: ['9-11'],
  pages: [
    {
      title: B('ŉ Breuk van ŉ hoeveelheid', 'A fraction of an amount'),
      text: B(
        'Om 3/4 van 120 te vind: verdeel 120 in 4 gelyke dele (die noemer vertel hoeveel dele), en neem 3 daarvan (die teller vertel hoeveel jy neem).\n120 ÷ 4 = 30. Dan 3 × 30 = 90.\n\nDus 3/4 van 120 = 90. Die reël: deel deur die noemer, vermenigvuldig met die teller. Tik die kolle op die prent.',
        'To find 3/4 of 120: split 120 into 4 equal parts (the denominator tells how many parts), and take 3 of them (the numerator tells how many you take).\n120 ÷ 4 = 30. Then 3 × 30 = 90.\n\nSo 3/4 of 120 = 90. The rule: divide by the denominator, multiply by the numerator. Tap the dots on the picture.',
      ),
      diagram: {
        svg: FRACTION_BAR,
        parts: [
          { id: 'whole', x: 200, y: 70, name: B('Die geheel: 120', 'The whole: 120'), info: B('Die hele staaf stel 120 voor.', 'The whole bar stands for 120.') },
          { id: 'one', x: 80, y: 130, name: B('Een deel: 120 ÷ 4 = 30', 'One part: 120 ÷ 4 = 30'), info: B('Die noemer is 4, dus vier gelyke dele van 30.', 'The denominator is 4, so four equal parts of 30.') },
          { id: 'three', x: 160, y: 182, name: B('3 dele: 3 × 30 = 90', '3 parts: 3 × 30 = 90'), info: B('Die teller is 3: die gearseerde dele is 3/4 van 120.', 'The numerator is 3: the shaded parts are 3/4 of 120.') },
          { id: 'empty', x: 320, y: 130, name: B('Die res: 30', 'The rest: 30'), info: B('Die ongearseerde deel is 1/4 van 120 = 30.', 'The unshaded part is 1/4 of 120 = 30.') },
        ],
      },
    },
    {
      title: B('Meer voorbeelde', 'More examples'),
      text: B(
        '• 2/3 van 45: 45 ÷ 3 = 15; 2 × 15 = 30.\n• 5/8 van R96: R96 ÷ 8 = R12; 5 × R12 = R60.\n• 1/2 van 5: 5 ÷ 2 = 2 1/2. Die antwoord hoef nie ŉ heelgetal te wees nie.\n\nOnthou: ŉ breuk is ook ŉ deling. 3/4 beteken 3 ÷ 4. As 3 pizzas deur 4 kinders gedeel word, kry elkeen 3/4 van ŉ pizza.',
        '• 2/3 of 45: 45 ÷ 3 = 15; 2 × 15 = 30.\n• 5/8 of R96: R96 ÷ 8 = R12; 5 × R12 = R60.\n• 1/2 of 5: 5 ÷ 2 = 2 1/2. The answer need not be a whole number.\n\nRemember: a fraction is also a division. 3/4 means 3 ÷ 4. If 3 pizzas are shared among 4 children, each gets 3/4 of a pizza.',
      ),
      pic: 'pizza',
    },
    {
      title: B('Onegte breuke en gemengde getalle', 'Improper fractions and mixed numbers'),
      text: B(
        'ŉ Onegte breuk het ŉ teller groter as of gelyk aan die noemer, soos 17/5. Dit beteken meer as een geheel. ŉ Gemengde getal het ŉ heelgetal en ŉ breuk, soos 3 2/5.\n\n17/5 → 17 ÷ 5 = 3 res 2, dus 3 2/5.\n2 3/4 → 2 × 4 + 3 = 11, dus 11/4.\n\nDie res word die teller; die noemer bly dieselfde.',
        'An improper fraction has a numerator bigger than or equal to the denominator, such as 17/5. It means more than one whole. A mixed number has a whole number and a fraction, such as 3 2/5.\n\n17/5 → 17 ÷ 5 = 3 remainder 2, so 3 2/5.\n2 3/4 → 2 × 4 + 3 = 11, so 11/4.\n\nThe remainder becomes the numerator; the denominator stays the same.',
      ),
      pic: 'input-numbers',
    },
    {
      title: B('Optel en aftrek met gemengde getalle', 'Adding and subtracting mixed numbers'),
      text: B(
        'Tel eers die heelgetalle by, dan die breuke. Maak seker die noemers is dieselfde:\n1 3/4 + 2 1/2 = 1 3/4 + 2 2/4 = 3 5/4 = 4 1/4.\n\nAftrek van ŉ heelgetal: 5 − 2 3/8. Dink aan 5 as 4 8/8. Dan 4 8/8 − 2 3/8 = 2 5/8.\n\nWanneer die breukdeel groter as een word, maak weer ŉ heelgetal daarvan.',
        'Add the whole numbers first, then the fractions. Make sure the denominators are the same:\n1 3/4 + 2 1/2 = 1 3/4 + 2 2/4 = 3 5/4 = 4 1/4.\n\nSubtracting from a whole number: 5 − 2 3/8. Think of 5 as 4 8/8. Then 4 8/8 − 2 3/8 = 2 5/8.\n\nWhen the fraction part becomes more than one, turn it into a whole number again.',
      ),
      pic: 'plus',
    },
    {
      title: B('Probleme oplos', 'Solving problems'),
      text: B(
        'Sam het R250. Hy spandeer 1/5 op ŉ boek en 2/5 op ŉ hemp. 1/5 + 2/5 = 3/5 is gespandeer. 1/5 van R250 = R50, dus 3/5 = R150 en R100 bly oor.\n\nOm breuke te vergelyk, gebruik gelyke noemers: 7/10 = 70/100 en 3/4 = 75/100, dus 3/4 is groter.\n\nSoek in ŉ woordsom "wat as geheel" en "watter deel": dit help jou kies tussen vermenigvuldig en deel.',
        'Sam has R250. He spends 1/5 on a book and 2/5 on a shirt. 1/5 + 2/5 = 3/5 is spent. 1/5 of R250 = R50, so 3/5 = R150 and R100 is left.\n\nTo compare fractions, use equal denominators: 7/10 = 70/100 and 3/4 = 75/100, so 3/4 is bigger.\n\nIn a word problem look for "what is the whole" and "what part": it helps you choose between multiplying and dividing.',
      ),
      pic: 'money-bag',
      fun: B('Die antieke Egiptenare het byna net breuke met 1 bo (1/2, 1/3, 1/4 …) gebruik. Ander breuke het hulle as somme geskryf: 3/4 was 1/2 + 1/4.', 'The Egyptians used almost only fractions with 1 on top (1/2, 1/3, 1/4 …) and wrote others as sums: 3/4 was 1/2 + 1/4.'),
    },
  ],
  asks: [
    kn(1, ['Wat is 1/4 van 120?', 'What is 1/4 of 120?'], '30', ['40', '480', '24'], ['120 ÷ 4 = 30.', '120 ÷ 4 = 30.']),
    k(1, ['Watter een is ŉ onegte breuk?', 'Which one is an improper fraction?'], ['7/4', '7/4'], [['3/4', '3/4'], ['4/7', '4/7'], ['2 1/4', '2 1/4']], ['Die teller (7) is groter as die noemer (4).', 'The numerator (7) is bigger than the denominator (4).']),
    kn(1, ['Skryf 2 3/4 as ŉ onegte breuk.', 'Write 2 3/4 as an improper fraction.'], '11/4', ['6/4', '23/4', '5/4'], ['2 × 4 + 3 = 11, noemer 4.', '2 × 4 + 3 = 11, denominator 4.']),
    kn(1, ['Wat is 1/2 van 18?', 'What is 1/2 of 18?'], '9', ['36', '6', '16'], ['18 ÷ 2 = 9.', '18 ÷ 2 = 9.']),
    kn(2, ['Wat is 3/4 van 120?', 'What is 3/4 of 120?'], '90', ['30', '40', '360'], ['120 ÷ 4 = 30; 3 × 30 = 90.', '120 ÷ 4 = 30; 3 × 30 = 90.']),
    kn(2, ['Wat is 2/3 van 45?', 'What is 2/3 of 45?'], '30', ['15', '90', '23'], ['45 ÷ 3 = 15; 2 × 15 = 30.', '45 ÷ 3 = 15; 2 × 15 = 30.']),
    kn(2, ['Wat is 5/8 van R96?', 'What is 5/8 of R96?'], 'R60', ['R12', 'R36', 'R480'], ['R96 ÷ 8 = R12; 5 × R12 = R60.', 'R96 ÷ 8 = R12; 5 × R12 = R60.']),
    kn(2, ['Skryf 17/5 as ŉ gemengde getal.', 'Write 17/5 as a mixed number.'], '3 2/5', ['3 1/5', '2 3/5', '3 3/5'], ['17 ÷ 5 = 3 res 2.', '17 ÷ 5 = 3 remainder 2.']),
    kn(2, ['Bereken 5 − 2 3/8.', 'Work out 5 − 2 3/8.'], '2 5/8', ['3 3/8', '2 3/8', '3 5/8'], ['5 = 4 8/8; 4 8/8 − 2 3/8 = 2 5/8.', '5 = 4 8/8; 4 8/8 − 2 3/8 = 2 5/8.']),
    kn(2, ['Mpho lees 3/5 van ŉ boek van 150 bladsye. Hoeveel bladsye het sy gelees?', 'Mpho reads 3/5 of a 150-page book. How many pages has she read?'], '90', ['30', '50', '450'], ['150 ÷ 5 = 30; 3 × 30 = 90.', '150 ÷ 5 = 30; 3 × 30 = 90.'], 'open-book'),
    kn(3, ['Bereken 1 3/4 + 2 1/2.', 'Work out 1 3/4 + 2 1/2.'], '4 1/4', ['3 4/6', '4 1/2', '3 3/4'], ['1 3/4 + 2 2/4 = 3 5/4 = 4 1/4.', '1 3/4 + 2 2/4 = 3 5/4 = 4 1/4.']),
    kn(3, ['Sam het R250. Hy spandeer 1/5 op ŉ boek en 2/5 op ŉ hemp. Hoeveel het hy oor?', 'Sam has R250. He spends 1/5 on a book and 2/5 on a shirt. How much is left?'], 'R100', ['R150', 'R50', 'R200'], ['1/5 + 2/5 = 3/5 gespandeer; 2/5 van R250 = R100 oor.', '1/5 + 2/5 = 3/5 spent; 2/5 of R250 = R100 left.'], 'money-bag'),
    kn(3, ['Skryf 7/4 as ŉ gemengde getal.', 'Write 7/4 as a mixed number.'], '1 3/4', ['1 1/4', '3 1/4', '1 3/7'], ['7 ÷ 4 = 1 res 3.', '7 ÷ 4 = 1 remainder 3.']),
    k(3, ['3 pizzas word gelykop onder 4 kinders gedeel. Hoeveel kry elkeen?', '3 pizzas are shared equally among 4 children. How much does each get?'], ['3/4 van ŉ pizza', '3/4 of a pizza'], [['4/3 van ŉ pizza', '4/3 of a pizza'], ['1/4 van ŉ pizza', '1/4 of a pizza'], ['1 1/2 pizzas', '1 1/2 pizzas']], ['Breuk is deling: 3 ÷ 4 = 3/4.', 'A fraction is a division: 3 ÷ 4 = 3/4.'], 'pizza'),
    kn(3, ['Wat is 3/8 van 64?', 'What is 3/8 of 64?'], '24', ['8', '16', '192'], ['64 ÷ 8 = 8; 3 × 8 = 24.', '64 ÷ 8 = 8; 3 × 8 = 24.']),
    kn(3, ['Skryf 4 2/3 as ŉ onegte breuk.', 'Write 4 2/3 as an improper fraction.'], '14/3', ['42/3', '8/3', '12/3'], ['4 × 3 + 2 = 14, noemer 3.', '4 × 3 + 2 = 14, denominator 3.']),
    k(4, ['Watter is meer: 3/5 van 70 of 2/3 van 60?', 'Which is more: 3/5 of 70 or 2/3 of 60?'], ['3/5 van 70 (42 teenoor 40)', '3/5 of 70 (42 versus 40)'], [['2/3 van 60', '2/3 of 60'], ['Hulle is gelyk.', 'They are equal.'], ['Mens kan nie sê sonder ŉ sakrekenaar nie.', 'You cannot tell without a calculator.']], ['70 ÷ 5 = 14; 3 × 14 = 42. 60 ÷ 3 = 20; 2 × 20 = 40.', '70 ÷ 5 = 14; 3 × 14 = 42. 60 ÷ 3 = 20; 2 × 20 = 40.']),
    kn(4, ['ŉ Tenk hou 240 l. Drie agstes word gebruik. Hoeveel liter bly oor?', 'A tank holds 240 l. Three eighths are used. How many litres are left?'], '150 l', ['90 l', '210 l', '160 l'], ['240 ÷ 8 = 30; 3 × 30 = 90 gebruik; 240 − 90 = 150.', '240 ÷ 8 = 30; 3 × 30 = 90 used; 240 − 90 = 150.'], 'droplet'),
    k(4, ['Watter is groter, 7/10 of 3/4, en hoekom?', 'Which is bigger, 7/10 or 3/4, and why?'], ['3/4, want 3/4 = 75/100 en 7/10 = 70/100', '3/4, because 3/4 = 75/100 and 7/10 = 70/100'], [['7/10, want 7 is groter as 3', '7/10, because 7 is bigger than 3'], ['7/10, want 10 is groter as 4', '7/10, because 10 is bigger than 4'], ['Hulle is gelyk.', 'They are equal.']], ['Gebruik gelyke noemers om te vergelyk.', 'Use equal denominators to compare.']),
    k(4, ['Lerato sê 2/5 van 30 = 30 ÷ 2 × 5 = 75. Wat is verkeerd?', 'Lerato says 2/5 of 30 = 30 ÷ 2 × 5 = 75. What is wrong?'], ['Sy het deur die teller gedeel; dit moes 30 ÷ 5 × 2 = 12 wees.', 'She divided by the numerator; it should be 30 ÷ 5 × 2 = 12.'], [['Niks; 75 is reg.', 'Nothing; 75 is correct.'], ['2/5 van 30 is groter as 30.', '2/5 of 30 is more than 30.'], ['Sy moes 2/5 by 30 optel.', 'She should have added 2/5 to 30.']], ['2/5 is minder as 1 geheel, so die antwoord moet minder as 30 wees.', '2/5 is less than one whole, so the answer must be less than 30.']),
    kn(4, ['Zinhle hardloop 2 3/4 km op Maandag en 3 1/2 km op Dinsdag. Hoe ver altesaam?', 'Zinhle runs 2 3/4 km on Monday and 3 1/2 km on Tuesday. How far altogether?'], '6 1/4 km', ['5 1/4 km', '5 4/6 km', '6 1/2 km'], ['2 3/4 + 3 2/4 = 5 5/4 = 6 1/4.', '2 3/4 + 3 2/4 = 5 5/4 = 6 1/4.'], 'person-running'),
    kn(5, ['ŉ Baadjie kos R480. ŉ Kwart van die prys word afgetrek, en dan nog ŉ derde van die NUWE prys. Wat is die finale prys?', 'A jacket costs R480. A quarter of the price is taken off, then a third of the NEW price is taken off. What is the final price?'], 'R240', ['R360', 'R200', 'R120'], ['R480 − R120 = R360; ŉ derde van R360 is R120; R360 − R120 = R240.', 'R480 − R120 = R360; a third of R360 is R120; R360 − R120 = R240.'], 'coat'),
    k(5, ['Watter breuk van 2 m is 50 cm?', 'What fraction of 2 m is 50 cm?'], ['1/4', '1/4'], [['1/2', '1/2'], ['1/40', '1/40'], ['1/3', '1/3']], ['2 m = 200 cm; 50/200 = 1/4.', '2 m = 200 cm; 50/200 = 1/4.']),
    kn(5, ['Ek dink aan ŉ getal. 3/4 daarvan is 36. Wat is die getal?', 'I am thinking of a number. 3/4 of it is 36. What is the number?'], '48', ['27', '108', '12'], ['3 dele = 36, so 1 deel = 12 en 4 dele = 48.', '3 parts = 36, so 1 part = 12 and 4 parts = 48.']),
  ],
};

// ───────────────────────── Unit 35: angles ─────────────────────────

/** a filled angle sector at (cx,cy) from the horizontal ray anticlockwise through `deg` degrees, with its two rays */
const angleSector = (cx: number, cy: number, r: number, deg: number, fill: string) => {
  const rad = (deg * Math.PI) / 180;
  const ex = cx + r * Math.cos(rad);
  const ey = cy - r * Math.sin(rad);
  const rayEnd = (len: number) => `${(cx + len * Math.cos(rad)).toFixed(1)} ${(cy - len * Math.sin(rad)).toFixed(1)}`;
  const shape =
    deg >= 360
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${STROKE}/>`
      : `<path d="M${cx} ${cy} L${cx + r} ${cy} A${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)} Z" fill="${fill}" stroke="none"/>`;
  const rays = deg >= 360 ? '' : `<path d="M${cx + 62} ${cy} L${cx} ${cy} L${rayEnd(62)}" fill="none" ${STROKE}/>`;
  return `${shape}${rays}<circle cx="${cx}" cy="${cy}" r="3.5" fill="#333"/>`;
};
const ANGLES = [
  angleSector(70, 105, 46, 40, '#cfe8f7'),
  angleSector(200, 105, 46, 90, '#d5ecc2'),
  angleSector(335, 105, 46, 130, '#ffe3a8'),
  angleSector(70, 235, 46, 180, '#f6b8c6'),
  angleSector(200, 235, 46, 240, '#e3d4f7'),
  angleSector(335, 235, 46, 360, '#ffd6a5'),
].join('');
const mid = (cx: number, cy: number, deg: number, f = 0.55 * 46): [number, number] => [Math.round(cx + f * Math.cos((Math.min(deg, 180) / 2 * Math.PI) / 180)), Math.round(cy - f * Math.sin((Math.min(deg, 180) / 2 * Math.PI) / 180))];

const CLOCK = (() => {
  const cx = 200, cy = 150, r = 115;
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" ${STROKE}/>`;
  s += `<path d="M${cx} ${cy} L${cx} ${cy - 90} A90 90 0 0 1 ${(cx + 90 * Math.sin(Math.PI * 2 / 3)).toFixed(1)} ${(cy - 90 * Math.cos(Math.PI * 2 / 3)).toFixed(1)} Z" fill="#cfe8f7" ${STROKE}/>`;
  for (let h = 0; h < 12; h++) {
    const a = (h * Math.PI) / 6;
    s += `<path d="M${(cx + (r - 12) * Math.sin(a)).toFixed(1)} ${(cy - (r - 12) * Math.cos(a)).toFixed(1)} L${(cx + (r - 2) * Math.sin(a)).toFixed(1)} ${(cy - (r - 2) * Math.cos(a)).toFixed(1)}" stroke="#333" stroke-width="3"/>`;
  }
  s += `<path d="M${cx} ${cy} L${cx} ${cy - 100}" stroke="#d94b4b" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M${cx} ${cy} L${(cx + 100 * Math.sin(Math.PI * 2 / 3)).toFixed(1)} ${(cy - 100 * Math.cos(Math.PI * 2 / 3)).toFixed(1)}" stroke="#333" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="6" fill="#333"/>`;
  return s;
})();

const U35: Unit = {
  id: 'maths-angles',
  title: B('Hoeke', 'Angles'),
  blurb: B('ŉ Hoek is hoeveel iets draai: leer skerp, stomp, gestrekte en inspringende hoeke ken, en meet draaie op ŉ horlosie.', 'An angle is how much something turns: learn acute, obtuse, straight and reflex angles, and measure turns on a clock.'),
  pic: 'triangular-ruler',
  ages: ['9-11'],
  pages: [
    {
      title: B('ŉ Hoek is ŉ draai', 'An angle is a turn'),
      text: B(
        'ŉ Hoek meet hoeveel ŉ lyn draai om dieselfde punt. Ons meet hoeke in grade (°).\n\nŉ Volle draai is 360°. ŉ Halwe draai is 180° en ŉ kwart draai is 90°. ŉ Kwart draai noem ons ŉ regte hoek: kyk na die hoek van ŉ bladsy of ŉ deur.\n\nHoe groter die draai, hoe groter die hoek.',
        'An angle measures how much a line turns about the same point. We measure angles in degrees (°).\n\nA full turn is 360°. A half turn is 180° and a quarter turn is 90°. A quarter turn is called a right angle: look at the corner of a page or a door.\n\nThe bigger the turn, the bigger the angle.',
      ),
      pic: 'counterclockwise-arrows-button',
    },
    {
      title: B('Die soorte hoeke', 'The kinds of angle'),
      text: B(
        '• Skerphoek: kleiner as 90°.\n• Regte hoek: presies 90°.\n• Stomphoek: tussen 90° en 180°.\n• Gestrekte hoek: presies 180° (ŉ reguit lyn).\n• Inspringende hoek: tussen 180° en 360°.\n• Volle draai: 360°.\n\nTik die kolle op die prent. Die gekleurde stuk wys elke hoek.',
        '• Acute angle: smaller than 90°.\n• Right angle: exactly 90°.\n• Obtuse angle: between 90° and 180°.\n• Straight angle: exactly 180° (a straight line).\n• Reflex angle: between 180° and 360°.\n• Full turn (revolution): 360°.\n\nTap the dots on the picture. The coloured part shows each angle.',
      ),
      diagram: {
        svg: ANGLES,
        parts: [
          { id: 'acute', x: mid(70, 105, 40)[0] + 12, y: mid(70, 105, 40)[1] - 2, name: B('Skerphoek (40°)', 'Acute angle (40°)'), info: B('Kleiner as ŉ regte hoek.', 'Smaller than a right angle.') },
          { id: 'right', x: mid(200, 105, 90)[0], y: mid(200, 105, 90)[1], name: B('Regte hoek (90°)', 'Right angle (90°)'), info: B('ŉ Kwart draai; die hoek van ŉ vierkant.', 'A quarter turn; the corner of a square.') },
          { id: 'obtuse', x: mid(335, 105, 130)[0], y: mid(335, 105, 130)[1], name: B('Stomphoek (130°)', 'Obtuse angle (130°)'), info: B('Groter as 90° maar kleiner as 180°.', 'Bigger than 90° but smaller than 180°.') },
          { id: 'straight', x: 70, y: 215, name: B('Gestrekte hoek (180°)', 'Straight angle (180°)'), info: B('ŉ Halwe draai: die twee arms vorm ŉ reguit lyn.', 'A half turn: the two arms form a straight line.') },
          { id: 'reflex', x: 190, y: 255, name: B('Inspringende hoek (240°)', 'Reflex angle (240°)'), info: B('Groter as 180°: meer as ŉ halwe draai.', 'Bigger than 180°: more than a half turn.') },
          { id: 'turn', x: 335, y: 215, name: B('Volle draai (360°)', 'Full turn (360°)'), info: B('Die arm draai heeltemal rond en kom weer by die begin uit.', 'The arm turns all the way round and ends where it began.') },
        ],
      },
    },
    {
      title: B('Hoeke op ŉ horlosie', 'Angles on a clock'),
      text: B(
        'ŉ Horlosie het 12 ure en ŉ volle draai is 360°. Dus is elke uur-streep 360° ÷ 12 = 30° van die volgende.\n\nDie minuutwyser draai van 12 na 4: 4 × 30° = 120° (ŉ stomphoek). Van 12 na 3 is 90° (ŉ regte hoek), en van 12 na 9 is 270°.\n\nDie uurwyser draai ook stadig: 30° in ŉ uur, dus ŉ halwe graad per minuut.',
        'A clock has 12 hours and a full turn is 360°. So each hour mark is 360° ÷ 12 = 30° from the next.\n\nThe minute hand turns from 12 to 4: 4 × 30° = 120° (an obtuse angle). From 12 to 3 is 90° (a right angle), and from 12 to 9 is 270°.\n\nThe hour hand also turns slowly: 30° in an hour, so half a degree per minute.',
      ),
      diagram: {
        svg: CLOCK,
        parts: [
          { id: 'twelve', x: 200, y: 49, name: B('Die 12', 'The 12'), info: B('Die beginpunt van die draai.', 'The starting point of the turn.') },
          { id: 'one', x: 252, y: 51, name: B('Een uur = 30°', 'One hour = 30°'), info: B('360° ÷ 12 = 30° tussen twee uur-strepe.', '360° ÷ 12 = 30° between two hour marks.') },
          { id: 'four', x: 291, y: 205, name: B('Die 4', 'The 4'), info: B('4 × 30° = 120° vanaf die 12.', '4 × 30° = 120° from the 12.') },
          { id: 'sector', x: 225, y: 125, name: B('120°', '120°'), info: B('Die gekleurde stuk is die draai van die minuutwyser van 12 na 4: ŉ stomphoek.', 'The coloured part is the minute hand’s turn from 12 to 4: an obtuse angle.') },
          { id: 'centre', x: 200, y: 150, name: B('Die middelpunt', 'The centre'), info: B('Al die hoeke begin hier, by die punt waar die wysers draai.', 'All the angles start here, at the point the hands turn about.') },
        ],
      },
    },
    {
      title: B('Hoeke in vorms', 'Angles in shapes'),
      text: B(
        'ŉ Reghoek en ŉ vierkant het vier regte hoeke elk. ŉ Parallelogram wat nie ŉ reghoek is nie, het twee skerp en twee stomp hoeke: teenoorstaande hoeke is gelyk, en twee hoeke langs mekaar tel op tot 180°.\n\nAs ŉ parallelogram ŉ skerp hoek van 60° het, is die hoek langs dit 180° − 60° = 120°.',
        'A rectangle and a square have four right angles each. A parallelogram that is not a rectangle has two acute and two obtuse angles: opposite angles are equal, and two angles next to each other add up to 180°.\n\nIf a parallelogram has an acute angle of 60°, the angle next to it is 180° − 60° = 120°.',
      ),
      pic: 'red-square',
    },
    {
      title: B('Kruisende lyne', 'Crossing lines'),
      text: B(
        'Wanneer twee reguit lyne kruis, vorm hulle vier hoeke. Hoeke teenoor mekaar is gelyk. Hoeke langs mekaar vorm saam ŉ reguit lyn, so hulle tel op tot 180°.\n\nAs een hoek 40° is, is die een langs dit 180° − 40° = 140°. Die teenoorstaande hoek is weer 40°, en die vier hoeke tel op tot 40° + 140° + 40° + 140° = 360°, ŉ volle draai.',
        'When two straight lines cross, they make four angles. Angles opposite each other are equal. Angles next to each other make a straight line together, so they add up to 180°.\n\nIf one angle is 40°, the one next to it is 180° − 40° = 140°. The opposite angle is 40° again, and the four angles add up to 40° + 140° + 40° + 140° = 360°, a full turn.',
      ),
      pic: 'multiply',
      fun: B('Die woord "graad" kom van die Latynse "gradus", wat "tree" beteken. Die getal 360 is dalk gekies deur antieke Babiloniërs, omdat 360 deur soveel getalle deelbaar is.', 'The word "degree" comes from the Latin "gradus", meaning "step". The number 360 was probably chosen by the ancient Babylonians because 360 divides by so many numbers.'),
    },
  ],
  asks: [
    k(1, ['ŉ Hoek van 120° is ŉ …', 'An angle of 120° is …'], ['stomphoek', 'obtuse angle'], [['skerphoek', 'acute angle'], ['regte hoek', 'right angle'], ['inspringende hoek', 'reflex angle']], ['Dit is groter as 90° en kleiner as 180°.', 'It is bigger than 90° and smaller than 180°.']),
    kn(1, ['Hoeveel grade is ŉ regte hoek?', 'How many degrees is a right angle?'], '90°', ['45°', '100°', '180°'], ['ŉ Regte hoek is ŉ kwart draai: 360° ÷ 4 = 90°.', 'A right angle is a quarter turn: 360° ÷ 4 = 90°.']),
    kn(1, ['Hoeveel grade is ŉ volle draai?', 'How many degrees is a full turn?'], '360°', ['180°', '90°', '100°'], ['ŉ Volle draai is 360°.', 'A full turn is 360°.']),
    k(1, ['ŉ Hoek kleiner as 90° is ŉ …', 'An angle smaller than 90° is an …'], ['skerphoek', 'acute angle'], [['stomphoek', 'obtuse angle'], ['inspringende hoek', 'reflex angle'], ['gestrekte hoek', 'straight angle']], ['Skerp beteken kleiner as ŉ regte hoek.', 'Acute means smaller than a right angle.']),
    k(2, ['ŉ Hoek van 210° is ŉ …', 'An angle of 210° is a …'], ['inspringende hoek', 'reflex angle'], [['stomphoek', 'obtuse angle'], ['gestrekte hoek', 'straight angle'], ['skerphoek', 'acute angle']], ['Dit lê tussen 180° en 360°.', 'It lies between 180° and 360°.']),
    kn(2, ['Hoeveel regte hoeke is in 3/4 van ŉ draai?', 'How many right angles are in 3/4 of a turn?'], '3', ['2', '4', '6'], ['Elke kwart draai is ŉ regte hoek, en 3/4 = 3 kwarte.', 'Each quarter turn is a right angle, and 3/4 = 3 quarters.']),
    kn(2, ['Deur hoeveel grade draai die minuutwyser van 12 na 4?', 'Through how many degrees does the minute hand turn from 12 to 4?'], '120°', ['90°', '240°', '60°'], ['4 uur-strepe × 30° = 120°.', '4 hour marks × 30° = 120°.'], 'twelve-o-clock'),
    kn(2, ['Hoeveel regte hoeke het ŉ reghoek?', 'How many right angles does a rectangle have?'], '4', ['2', '0', '1'], ['Al vier hoeke van ŉ reghoek is 90°.', 'All four angles of a rectangle are 90°.']),
    k(2, ['ŉ Parallelogram wat nie ŉ reghoek is nie, het …', 'A parallelogram that is not a rectangle has …'], ['twee skerp en twee stomp hoeke', 'two acute and two obtuse angles'], [['vier regte hoeke', 'four right angles'], ['vier skerp hoeke', 'four acute angles'], ['drie stomp en een skerp hoek', 'three obtuse angles and one acute angle']], ['Teenoorstaande hoeke is gelyk; langs mekaar tel hulle op tot 180°.', 'Opposite angles are equal; next to each other they add up to 180°.']),
    k(2, ['ŉ Hoek van presies 180° is ŉ …', 'An angle of exactly 180° is a …'], ['gestrekte hoek', 'straight angle'], [['inspringende hoek', 'reflex angle'], ['regte hoek', 'right angle'], ['stomphoek', 'obtuse angle']], ['Die twee arms vorm ŉ reguit lyn.', 'The two arms form a straight line.']),
    kn(3, ['Deur hoeveel grade draai die uurwyser van 3 uur tot 6 uur?', 'Through how many degrees does the hour hand turn from 3 o’clock to 6 o’clock?'], '90°', ['180°', '30°', '45°'], ['3 ure × 30° = 90°.', '3 hours × 30° = 90°.']),
    kn(3, ['Watter hoek is ŉ stomphoek?', 'Which angle is obtuse?'], '135°', ['85°', '90°', '190°'], ['Stomp is tussen 90° en 180°.', 'Obtuse is between 90° and 180°.']),
    k(3, ['Watter volgorde gaan van kleinste na grootste hoek? (skerp 30°, regte, gestrekte, inspringende 250°)', 'Which order goes from the smallest to the biggest angle? (acute 30°, right, straight, reflex 250°)'], ['30°, 90°, 180°, 250°', '30°, 90°, 180°, 250°'], [['30°, 180°, 90°, 250°', '30°, 180°, 90°, 250°'], ['90°, 30°, 180°, 250°', '90°, 30°, 180°, 250°'], ['250°, 180°, 90°, 30°', '250°, 180°, 90°, 30°']], ['Skerp < regte < gestrekte < inspringende.', 'Acute < right < straight < reflex.']),
    k(3, ['Jy kyk noord en draai ŉ kwart draai kloksgewys. Waarheen kyk jy nou?', 'You face north and make a quarter turn clockwise. Which way do you face now?'], ['Oos', 'East'], [['Wes', 'West'], ['Suid', 'South'], ['Noordoos', 'North-east']], ['Kloksgewys van noord is oos.', 'Clockwise from north is east.'], 'compass'),
    k(3, ['Jy kyk oos en draai ŉ halwe draai. Waarheen kyk jy?', 'You face east and make a half turn. Which way do you face?'], ['Wes', 'West'], [['Noord', 'North'], ['Suid', 'South'], ['Oos', 'East']], ['ŉ Halwe draai (180°) keer jou om.', 'A half turn (180°) turns you round.']),
    kn(3, ['Deur hoeveel grade draai die minuutwyser van 12 na 9 (kloksgewys)?', 'Through how many degrees does the minute hand turn from 12 to 9 (clockwise)?'], '270°', ['90°', '180°', '300°'], ['9 × 30° = 270°.', '9 × 30° = 270°.']),
    kn(4, ['Twee reguit lyne kruis. Een hoek is 40°. Hoe groot is die hoek langs dit?', 'Two straight lines cross. One angle is 40°. How big is the angle next to it?'], '140°', ['40°', '50°', '320°'], ['Hoeke langs mekaar vorm ŉ reguit lyn: 180° − 40° = 140°.', 'Angles next to each other make a straight line: 180° − 40° = 140°.']),
    k(4, ['Wanneer twee reguit lyne kruis, watter stelling is altyd waar?', 'When two straight lines cross, which statement is always true?'], ['Teenoorstaande hoeke is gelyk.', 'Opposite angles are equal.'], [['Al vier hoeke is gelyk.', 'All four angles are equal.'], ['Hoeke langs mekaar is gelyk.', 'Angles next to each other are equal.'], ['Teenoorstaande hoeke tel op tot 180°.', 'Opposite angles add up to 180°.']], ['Al vier is net gelyk as die lyne reghoekig kruis.', 'All four are equal only if the lines cross at right angles.']),
    kn(4, ['Dit is 5 uur. Wat is die kleinste hoek tussen die wysers?', 'It is 5 o’clock. What is the smaller angle between the hands?'], '150°', ['120°', '180°', '210°'], ['5 × 30° = 150°. (Die ander kant is 210°.)', '5 × 30° = 150°. (The other way round is 210°.)'], 'five-o-clock'),
    k(4, ['Amy sê ŉ hoek van 100° is skerp omdat dit naby 90° is. Is sy reg?', 'Amy says an angle of 100° is acute because it is close to 90°. Is she right?'], ['Nee: skerp is kleiner as 90°, so 100° is ŉ stomphoek.', 'No: acute is smaller than 90°, so 100° is an obtuse angle.'], [['Ja: dit is naby genoeg.', 'Yes: it is close enough.'], ['Nee: 100° is ŉ regte hoek.', 'No: 100° is a right angle.'], ['Nee: 100° is ŉ inspringende hoek.', 'No: 100° is a reflex angle.']], ['Die reël is streng: kleiner as 90° is skerp.', 'The rule is strict: smaller than 90° is acute.']),
    kn(4, ['ŉ Parallelogram het ŉ hoek van 60°. Hoe groot is die hoek langs dit?', 'A parallelogram has an angle of 60°. How big is the angle next to it?'], '120°', ['60°', '30°', '90°'], ['Hoeke langs mekaar tel op tot 180°: 180° − 60° = 120°.', 'Angles next to each other add up to 180°: 180° − 60° = 120°.']),
    kn(5, ['Dit is 3:30. Hoe groot is die kleinste hoek tussen die wysers? (Die uurwyser het ook ŉ halwe uur gedraai.)', 'It is 3:30. How big is the smaller angle between the hands? (The hour hand has also moved half an hour.)'], '75°', ['90°', '60°', '105°'], ['Minuutwyser by 180°; uurwyser by 3 × 30° + 15° = 105°. 180° − 105° = 75°.', 'The minute hand is at 180°; the hour hand at 3 × 30° + 15° = 105°. 180° − 105° = 75°.']),
    kn(5, ['ŉ Wiel draai 3 volle draaie en dan nog ŉ kwart draai. Deur hoeveel grade het dit gedraai?', 'A wheel makes 3 full turns and then a quarter turn. Through how many degrees has it turned?'], N(1170) + '°', [N(1080) + '°', N(1260) + '°', '990°'], ['3 × 360° = 1 080°; plus 90° = 1 170°.', '3 × 360° = 1 080°; plus 90° = 1 170°.'], 'bicycle'),
    kn(5, ['In ŉ parallelogram is een hoek drie keer so groot soos die hoek langs dit. Hoe groot is die kleiner hoek?', 'In a parallelogram one angle is three times as big as the angle next to it. How big is the smaller angle?'], '45°', ['60°', '30°', '90°'], ['x + 3x = 180°, dus 4x = 180° en x = 45°.', 'x + 3x = 180°, so 4x = 180° and x = 45°.']),
  ],
};

// ───────────────────────── Unit 36: transformations and tessellations ─────────────────────────

const F_SHAPE = '0,0 35,0 35,10 10,10 10,20 25,20 25,30 10,30 10,50 0,50';
const fShape = (transform: string, fill: string) => `<polygon points="${F_SHAPE}" fill="${fill}" ${STROKE} transform="${transform}"/>`;
const TRANSFORMS = `
<rect x="10" y="20" width="380" height="270" rx="12" fill="#f7fbff" stroke="#dde7ef" stroke-width="2"/>
${fShape('translate(30 40) scale(1.4)', '#cfe8f7')}
${fShape('translate(140 40) scale(1.4)', '#ffe3a8')}
<path d="M92 75 H134 M126 69 L134 75 L126 81" fill="none" stroke="#d9822b" stroke-width="2.5"/>
${fShape('translate(260 40) scale(1.4)', '#cfe8f7')}
${fShape('rotate(90 260 110) translate(260 40) scale(1.4)', '#f6b8c6')}
<circle cx="260" cy="110" r="4" fill="#333"/>
<path d="M140 165 V255" stroke="#d94b4b" stroke-width="2.5" stroke-dasharray="7 5"/>
${fShape('translate(50 170) scale(1.4)', '#cfe8f7')}
${fShape('translate(230 170) scale(-1.4 1.4)', '#d5ecc2')}
`;

const hexPath = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((90 + 60 * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
const pentagon = (vx: number, vy: number, side: number, startDeg: number) => {
  const pts: string[] = [`${vx.toFixed(1)},${vy.toFixed(1)}`];
  let x = vx;
  let y = vy;
  let dir = startDeg;
  for (let i = 0; i < 4; i++) {
    x += side * Math.cos((dir * Math.PI) / 180);
    y += side * Math.sin((dir * Math.PI) / 180);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    dir += 72;
  }
  return pts.join(' ');
};
const TESS = (() => {
  const R = 26;
  const cx = 105;
  const cy = 150;
  const centres: Array<[number, number, string]> = [[0, 0, '#ffe3a8'], [45, 0, '#cfe8f7'], [-45, 0, '#cfe8f7'], [22.5, 39, '#d5ecc2'], [-22.5, 39, '#d5ecc2'], [22.5, -39, '#d5ecc2'], [-22.5, -39, '#d5ecc2']];
  let s = '';
  for (const [dx, dy, fill] of centres) s += `<polygon points="${hexPath(cx + dx, cy + dy, R)}" fill="${fill}" ${STROKE}/>`;
  const vx = 305;
  const vy = 150;
  const side = 44;
  const cols = ['#cfe8f7', '#ffe3a8', '#d5ecc2'];
  for (let i = 0; i < 3; i++) s += `<polygon points="${pentagon(vx, vy, side, 108 * i)}" fill="${cols[i]}" ${STROKE}/>`;
  const p = (deg: number) => `${(vx + side * Math.cos((deg * Math.PI) / 180)).toFixed(1)} ${(vy + side * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
  s += `<path d="M${vx} ${vy} L${p(324)} A${side} ${side} 0 0 1 ${p(360)} Z" fill="#fff" stroke="#d94b4b" stroke-width="2" stroke-dasharray="5 4"/>`;
  return s;
})();
const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [Math.round(cx + r * Math.cos((deg * Math.PI) / 180)), Math.round(cy + r * Math.sin((deg * Math.PI) / 180))];

const U36: Unit = {
  id: 'maths-transformations',
  title: B('Transformasies en tesselasies', 'Transformations and tessellations'),
  blurb: B('Skuif, spieël en draai vorms, kyk watter vorms sonder gapings pas, en ontdek wat vergroting met oppervlakte doen.', 'Slide, flip and turn shapes, see which shapes fit without gaps, and find out what enlarging does to area.'),
  pic: 'artist-palette',
  ages: ['9-11'],
  pages: [
    {
      title: B('Skuif, spieël en draai', 'Slide, flip and turn'),
      text: B(
        'Wiskundiges verander die ligging van ŉ vorm op drie maniere, sonder om die grootte of vorm te verander:\n• Translasie (skuif): die vorm gly in ŉ reguit lyn, sonder om te draai.\n• Refleksie (spieël): die vorm word omgekeer oor ŉ spieëllyn, soos in ŉ spieël.\n• Rotasie (draai): die vorm draai om ŉ vaste punt.\n\nTik die kolle op die prent.',
        'Mathematicians change the position of a shape in three ways, without changing its size or shape:\n• Translation (slide): the shape glides in a straight line, without turning.\n• Reflection (flip): the shape is flipped over a mirror line, as in a mirror.\n• Rotation (turn): the shape turns about a fixed point.\n\nTap the dots on the picture.',
      ),
      diagram: {
        svg: TRANSFORMS,
        parts: [
          { id: 'orig', x: 37, y: 75, name: B('Die oorspronklike vorm', 'The original shape'), info: B('ŉ Vorm soos die letter F.', 'A shape like the letter F.') },
          { id: 'slide', x: 147, y: 75, name: B('Translasie (skuif)', 'Translation (slide)'), info: B('Dieselfde vorm, dieselfde rigting, net verskuif na regs.', 'The same shape facing the same way, just moved to the right.') },
          { id: 'pivot', x: 260, y: 110, name: B('Draaipunt', 'Centre of rotation'), info: B('Die punt waarom die vorm draai.', 'The point the shape turns about.') },
          { id: 'turn', x: 295, y: 117, name: B('Rotasie (draai)', 'Rotation (turn)'), info: B('Dieselfde F, ŉ kwart draai kloksgewys om die draaipunt.', 'The same F, a quarter turn clockwise about the pivot.') },
          { id: 'orig2', x: 57, y: 205, name: B('Die oorspronklike vorm', 'The original shape'), info: B('Dit staan links van die spieëllyn.', 'It stands to the left of the mirror line.') },
          { id: 'mirror', x: 140, y: 205, name: B('Spieëllyn', 'Mirror line'), info: B('Elke punt is ewe ver van die lyn as sy spieëlbeeld.', 'Each point is the same distance from the line as its mirror image.') },
          { id: 'flip', x: 223, y: 205, name: B('Refleksie (spieël)', 'Reflection (flip)'), info: B('Die F is omgekeer: links en regs het van plek verruil.', 'The F is flipped: left and right have swapped.') },
        ],
      },
    },
    {
      title: B('Beskryf wat gebeur het', 'Describe what happened'),
      text: B(
        'Beskryf ŉ transformasie met woorde:\n• Skuif: "3 blokkies na regs en 2 na bo".\n• Refleksie: "oor die vertikale lyn". Die letter b word d.\n• Rotasie: "ŉ kwart draai kloksgewys om die punt". As ŉ vorm se bokant na noord wys, wys dit na ŉ kwart draai kloksgewys na oos.\n\nSkuif jy 3 regs en 2 op, kom jy terug deur 3 links en 2 af te skuif.',
        'Describe a transformation in words:\n• Slide: "3 blocks to the right and 2 up".\n• Reflection: "over the vertical line". The letter b becomes d.\n• Rotation: "a quarter turn clockwise about the point". If the top of a shape points north, after a quarter turn clockwise it points east.\n\nIf you slide 3 right and 2 up, you come back by sliding 3 left and 2 down.',
      ),
      pic: 'counterclockwise-arrows-button',
    },
    {
      title: B('Tesselasies: geen gapings, geen oorvleueling', 'Tessellations: no gaps, no overlaps'),
      text: B(
        'ŉ Tesselasie (teëlpatroon) bedek ŉ vlak met herhaalde vorms sonder gapings of oorvleueling. By elke punt waar vorms ontmoet, moet die hoeke saam 360° wees.\n\nGelyksydige driehoeke (6 × 60°), vierkante (4 × 90°) en gewone seshoeke (3 × 120°) pas. Gewone vyfhoeke het hoeke van 108°; drie maak 324° en laat ŉ gaping van 36°, en vier oorvleuel. Dus pas hulle nie op hul eie nie.',
        'A tessellation (tiling pattern) covers a surface with repeated shapes without gaps or overlaps. At every point where shapes meet, the angles must add up to 360°.\n\nEquilateral triangles (6 × 60°), squares (4 × 90°) and regular hexagons (3 × 120°) fit. Regular pentagons have angles of 108°; three make 324° and leave a gap of 36°, and four overlap. So they do not fit on their own.',
      ),
      diagram: {
        svg: TESS,
        parts: [
          { id: 'hex', x: 105, y: 150, name: B('ŉ Gewone seshoek', 'A regular hexagon'), info: B('Ses gelyke sye; elke hoek is 120°.', 'Six equal sides; each angle is 120°.') },
          { id: 'meet', x: 128, y: 137, name: B('Drie seshoeke ontmoet', 'Three hexagons meet'), info: B('3 × 120° = 360°: geen gaping, geen oorvleueling.', '3 × 120° = 360°: no gap, no overlap.') },
          { id: 'vertex', x: 305, y: 150, name: B('Drie vyfhoeke ontmoet', 'Three pentagons meet'), info: B('3 × 108° = 324°. Dit is minder as 360°.', '3 × 108° = 324°. That is less than 360°.') },
          { id: 'pent', x: polar(305, 150, 28, 54)[0], y: polar(305, 150, 28, 54)[1], name: B('ŉ Gewone vyfhoek', 'A regular pentagon'), info: B('Elke hoek is 108°.', 'Each angle is 108°.') },
          { id: 'gap', x: polar(305, 150, 26, 342)[0], y: polar(305, 150, 26, 342)[1], name: B('Die gaping: 36°', 'The gap: 36°'), info: B('360° − 324° = 36°. Hier pas geen vyfhoek nie.', '360° − 324° = 36°. No pentagon fits here.') },
        ],
      },
    },
    {
      title: B('Vergroting', 'Enlargement'),
      text: B(
        'ŉ Vergroting maak ŉ vorm groter met dieselfde verhouding in alle rigtings. As jy die sye met 2 vermenigvuldig (skaalfaktor 2), word ŉ reghoek van 3 cm × 2 cm een van 6 cm × 4 cm.\n\nMaar die oppervlakte? Van 6 cm² word dit 24 cm²: vier keer groter! Die oppervlakte verander met die skaalfaktor × skaalfaktor.\n\nŉ Verkleining werk dieselfde, met ŉ skaalfaktor kleiner as 1.',
        'An enlargement makes a shape bigger by the same ratio in every direction. If you multiply the sides by 2 (scale factor 2), a 3 cm × 2 cm rectangle becomes 6 cm × 4 cm.\n\nBut the area? From 6 cm² it becomes 24 cm²: four times as big! The area changes by scale factor × scale factor.\n\nA reduction works the same way, with a scale factor smaller than 1.',
      ),
      pic: 'magnifying-glass-tilted-left',
    },
    {
      title: B('Patrone in die lewe', 'Patterns in life'),
      text: B(
        'Tesselasies en transformasies is oral. Heuningbye bou seshoekige selle. Ndebele-kunstenaars skilder helder meetkundige patrone op mure, waar vorms herhaal, gespieël en gedraai word. Kralewerk en geweefde matte gebruik ook skuiwe en spieëlings.\n\nKyk na vloere, toue en kleredrag: sien jy skuiwe, spieëlings of draaie?',
        'Tessellations and transformations are everywhere. Honeybees build hexagonal cells. Ndebele artists paint bright geometric patterns on walls, where shapes are repeated, mirrored and turned. Beadwork and woven mats also use slides and reflections.\n\nLook at floors, fences and clothes: can you see slides, reflections or turns?',
      ),
      pic: 'honeybee',
      fun: B('Heuningbye gebruik seshoeke omdat dit die minste was nodig het om die meeste heuning te hou: geen spasie word vermors nie.', 'Honeybees use hexagons because they need the least wax to hold the most honey: no space is wasted.'),
    },
  ],
  asks: [
    k(1, ['ŉ Vorm gly reguit sonder om te draai. Dit is ŉ …', 'A shape glides straight without turning. This is a …'], ['translasie (skuif)', 'translation (slide)'], [['refleksie (spieël)', 'reflection (flip)'], ['rotasie (draai)', 'rotation (turn)'], ['vergroting', 'enlargement']], ['Translasie is ŉ skuif.', 'A translation is a slide.']),
    k(1, ['ŉ Vorm word omgekeer oor ŉ spieëllyn. Dit is ŉ …', 'A shape is flipped over a mirror line. This is a …'], ['refleksie', 'reflection'], [['translasie', 'translation'], ['rotasie', 'rotation'], ['tesselasie', 'tessellation']], ['Refleksie gee ŉ spieëlbeeld.', 'A reflection gives a mirror image.']),
    k(1, ['ŉ Vorm draai om ŉ vaste punt. Dit is ŉ …', 'A shape turns about a fixed point. This is a …'], ['rotasie', 'rotation'], [['refleksie', 'reflection'], ['translasie', 'translation'], ['vergroting', 'enlargement']], ['Rotasie is ŉ draai.', 'A rotation is a turn.']),
    k(1, ['Verander ŉ skuif, spieël of draai die grootte van ŉ vorm?', 'Does a slide, flip or turn change the size of a shape?'], ['Nee, dit bly presies dieselfde grootte en vorm.', 'No, it stays exactly the same size and shape.'], [['Ja, dit word groter.', 'Yes, it gets bigger.'], ['Ja, dit word kleiner.', 'Yes, it gets smaller.'], ['Net ŉ spieël maak dit groter.', 'Only a flip makes it bigger.']], ['Hierdie transformasies verskuif net die vorm.', 'These transformations only move the shape.']),
    k(2, ['Die letter b word oor ŉ vertikale lyn omgekeer en lyk soos d. Watter transformasie is dit?', 'The letter b is flipped over a vertical line and looks like d. Which transformation is this?'], ['refleksie', 'reflection'], [['translasie', 'translation'], ['rotasie', 'rotation'], ['vergroting', 'enlargement']], ['Links en regs het verruil: ŉ spieëlbeeld.', 'Left and right have swapped: a mirror image.']),
    k(2, ['Die bokant van ŉ vorm wys noord. Dit draai ŉ kwart draai kloksgewys. Waarheen wys die bokant nou?', 'The top of a shape points north. It turns a quarter turn clockwise. Which way does the top point now?'], ['Oos', 'East'], [['Wes', 'West'], ['Suid', 'South'], ['Noord', 'North']], ['Kloksgewys van noord is oos.', 'Clockwise from north is east.'], 'compass'),
    k(2, ['Watter vorm pas NIE alleen sonder gapings nie?', 'Which shape does NOT fit on its own without gaps?'], ['gewone vyfhoek', 'regular pentagon'], [['gewone seshoek', 'regular hexagon'], ['vierkant', 'square'], ['gelyksydige driehoek', 'equilateral triangle']], ['108° gaan nie ŉ heelgetal keer in 360° nie.', '108° does not go a whole number of times into 360°.']),
    k(2, ['ŉ Reghoek van 3 cm × 2 cm word vergroot met skaalfaktor 2. Wat is die nuwe sye?', 'A 3 cm × 2 cm rectangle is enlarged with scale factor 2. What are the new sides?'], ['6 cm × 4 cm', '6 cm × 4 cm'], [['5 cm × 4 cm', '5 cm × 4 cm'], ['6 cm × 2 cm', '6 cm × 2 cm'], ['12 cm × 8 cm', '12 cm × 8 cm']], ['Albei sye word met 2 vermenigvuldig.', 'Both sides are multiplied by 2.']),
    kn(2, ['Drie gewone seshoeke ontmoet by ŉ punt. Elke hoek is 120°. Hoeveel grade is dit saam?', 'Three regular hexagons meet at a point. Each angle is 120°. How many degrees is that together?'], '360°', ['180°', '300°', '720°'], ['3 × 120° = 360°, ŉ volle draai.', '3 × 120° = 360°, a full turn.']),
    k(2, ['Die letter p word ŉ halwe draai (180°) gedraai. Na watter letter lyk dit?', 'The letter p is turned through a half turn (180°). Which letter does it look like?'], ['d', 'd'], [['b', 'b'], ['q', 'q'], ['p', 'p']], ['Die stam wys nou op en die lus is onder links: ŉ d.', 'The stem now points up and the bowl is bottom left: a d.']),
    kn(3, ['ŉ Reghoek se sye word verdubbel. Hoeveel keer groter word die oppervlakte?', 'A rectangle’s sides are doubled. How many times bigger does its area become?'], '4', ['2', '6', '8'], ['Skaalfaktor 2 gee 2 × 2 = 4 keer die oppervlakte.', 'Scale factor 2 gives 2 × 2 = 4 times the area.']),
    k(3, ['Hoekom pas vierkante sonder gapings?', 'Why do squares fit together without gaps?'], ['Vier regte hoeke (4 × 90°) vul ŉ volle draai van 360° by elke punt.', 'Four right angles (4 × 90°) fill a full turn of 360° at each point.'], [['Want hulle het vier gelyke sye, en alle vorms met gelyke sye pas.', 'Because they have four equal sides, and all shapes with equal sides fit.'], ['Want drie vierkante ontmoet by elke hoek.', 'Because three squares meet at each corner.'], ['Want elke hoek is 120°.', 'Because each corner is 120°.']], ['Die hoeke by ŉ punt moet 360° wees.', 'The angles at a point must total 360°.']),
    kn(3, ['Drie gewone vyfhoeke ontmoet by ŉ punt (elke hoek 108°). Hoe groot is die gaping?', 'Three regular pentagons meet at a point (each angle 108°). How big is the gap?'], '36°', ['72°', '108°', '0°'], ['3 × 108° = 324° en 360° − 324° = 36°.', '3 × 108° = 324° and 360° − 324° = 36°.']),
    k(3, ['Watter vorm kan alleen oor ŉ vlak getessel?', 'Which shape can tessellate a surface on its own?'], ['gewone seshoek', 'regular hexagon'], [['gewone vyfhoek', 'regular pentagon'], ['sirkel', 'circle'], ['gewone agthoek', 'regular octagon']], ['Hoeke van 120° maak presies 360°.', 'Angles of 120° make exactly 360°.']),
    kn(3, ['ŉ Vierkant van 4 cm word vergroot met skaalfaktor 3. Hoe lank is ŉ sy nou?', 'A 4 cm square is enlarged with scale factor 3. How long is a side now?'], '12 cm', ['7 cm', '16 cm', '48 cm'], ['4 × 3 = 12.', '4 × 3 = 12.']),
    k(3, ['ŉ Vorm skuif 3 blokkies regs en 2 op. Hoe kry jy dit terug na sy begin?', 'A shape slides 3 squares right and 2 up. How do you get it back to where it began?'], ['3 links en 2 af', '3 left and 2 down'], [['3 regs en 2 af', '3 right and 2 down'], ['2 links en 3 af', '2 left and 3 down'], ['3 links en 2 op', '3 left and 2 up']], ['Doen elke skuif in die teenoorgestelde rigting.', 'Reverse each slide.']),
    k(4, ['Jy kyk oos, draai ŉ halwe draai en dan ŉ kwart draai kloksgewys. Waarheen kyk jy?', 'You face east, make a half turn and then a quarter turn clockwise. Which way do you face?'], ['Noord', 'North'], [['Suid', 'South'], ['Oos', 'East'], ['Wes', 'West']], ['Halwe draai: wes. Kloksgewys van wes is noord.', 'Half turn: west. Clockwise from west is north.'], 'compass'),
    kn(4, ['ŉ Vierkant met sy van 4 cm word vergroot tot sy van 12 cm. Hoeveel keer groter is die oppervlakte?', 'A square with side 4 cm is enlarged to side 12 cm. How many times bigger is the area?'], '9', ['3', '6', '12'], ['Skaalfaktor 3: 3 × 3 = 9 keer (16 cm² word 144 cm²).', 'Scale factor 3: 3 × 3 = 9 times (16 cm² becomes 144 cm²).']),
    k(4, ['Thabo sê as jy die sye van ŉ vorm verdubbel, verdubbel die oppervlakte. Wat is verkeerd?', 'Thabo says if you double the sides of a shape, the area doubles. What is wrong?'], ['Die oppervlakte word 4 keer groter, nie 2 keer nie.', 'The area becomes 4 times bigger, not 2 times.'], [['Die oppervlakte word 3 keer groter.', 'The area becomes 3 times bigger.'], ['Die oppervlakte bly dieselfde.', 'The area stays the same.'], ['Niks; hy is reg.', 'Nothing; he is right.']], ['Lengte en breedte word albei 2 keer groter: 2 × 2 = 4.', 'Length and breadth both become 2 times bigger: 2 × 2 = 4.']),
    k(4, ['Watter letter lyk dieselfde na ŉ halwe draai (180°)?', 'Which letter looks the same after a half turn (180°)?'], ['N', 'N'], [['F', 'F'], ['L', 'L'], ['E', 'E']], ['Die N se onderkant en bokant verruil, maar dit lyk dieselfde.', 'The top and bottom of the N swap, but it looks the same.']),
    k(4, ['Watter alledaagse ding is die beste voorbeeld van refleksie?', 'Which everyday thing is the best example of a reflection?'], ['Die twee vlerke van ŉ skoenlapper', 'The two wings of a butterfly'], [['ŉ Trein wat langs reguit spore ry', 'A train running along straight rails'], ['ŉ Windpomp wat draai', 'A windmill spinning'], ['ŉ Foto wat twee keer groter gedruk word', 'A photo printed twice as big']], ['Die linkerhelfte is die spieëlbeeld van die regterhelfte.', 'The left half is the mirror image of the right half.'], 'butterfly'),
    k(5, ['Twee gewone agthoeke (hoek 135°) en een vierkant (hoek 90°) ontmoet by ŉ punt. Vul hulle ŉ volle draai?', 'Two regular octagons (angle 135°) and one square (angle 90°) meet at a point. Do they fill a full turn?'], ['Ja: 135° + 135° + 90° = 360°.', 'Yes: 135° + 135° + 90° = 360°.'], [['Nee: dit is 300°.', 'No: it is 300°.'], ['Nee: agthoeke en vierkante kan nie saam pas nie.', 'No: octagons and squares cannot fit together.'], ['Ja: 135° + 90° = 225°.', 'Yes: 135° + 90° = 225°.']], ['Agthoeke alleen pas nie, maar agthoeke en vierkante saam wel (soos sommige teëlvloere).', 'Octagons alone do not fit, but octagons and squares together do (like some tiled floors).']),
    kn(5, ['ŉ Vorm met oppervlakte 5 cm² word vergroot met skaalfaktor 3. Wat is die nuwe oppervlakte?', 'A shape with area 5 cm² is enlarged with scale factor 3. What is the new area?'], '45 cm²', ['15 cm²', '25 cm²', '135 cm²'], ['3 × 3 = 9; 5 × 9 = 45.', '3 × 3 = 9; 5 × 9 = 45.']),
    kn(5, ['ŉ Foto van 6 cm × 4 cm word vergroot sodat die lang sy 18 cm is. Wat is die oppervlakte van die vergroting?', 'A photo of 6 cm × 4 cm is enlarged so the long side is 18 cm. What is the area of the enlargement?'], '216 cm²', ['72 cm²', '144 cm²', '108 cm²'], ['Skaalfaktor 18 ÷ 6 = 3, dus die kort sy is 12 cm. 18 × 12 = 216.', 'Scale factor 18 ÷ 6 = 3, so the short side is 12 cm. 18 × 12 = 216.'], 'framed-picture'),
  ],
};

// ───────────────────────── Unit 37: double bar graphs and averages ─────────────────────────

const DOUBLE_BAR = (() => {
  const base = 250;
  const u = 10;
  const groups = [[12, 10], [9, 14], [15, 11]];
  let s = `<path d="M50 40 V${base} H370" fill="none" ${STROKE}/>`;
  for (let v = 5; v <= 15; v += 5) s += `<path d="M50 ${base - v * u} H370" stroke="#d6dde3" stroke-width="1.5"/>`;
  groups.forEach(([b, g], i) => {
    const cx = 105 + i * 115;
    s += rect(cx - 34, base - b * u, 32, b * u, '#8ec1ea');
    s += rect(cx + 2, base - g * u, 32, g * u, '#f4b183');
  });
  return s;
})();
const barTop = (i: number, side: 0 | 1, v: number): [number, number] => [105 + i * 115 + (side === 0 ? -18 : 18), 250 - v * 10];

const U37: Unit = {
  id: 'maths-averages',
  title: B('Dubbele staafgrafieke, modus, mediaan en gemiddelde', 'Double bar graphs, mode, median and mean'),
  blurb: B('Vergelyk twee groepe op een grafiek en kies die "gemiddelde" wat die beste by die data pas.', 'Compare two groups on one graph and choose the "average" that fits the data best.'),
  pic: 'bar-chart',
  ages: ['9-11'],
  pages: [
    {
      title: B('Dubbele staafgrafieke', 'Double bar graphs'),
      text: B(
        'ŉ Dubbele staafgrafiek het twee stawe langs mekaar vir elke kategorie, sodat jy twee groepe kan vergelyk. Hier wys blou die seuns en oranje die dogters wat drie sportsoorte kies: sokker, netbal en atletiek.\n\nLees die skaal op die vertikale as. Die verskil tussen twee stawe vertel jou watter groep meer het. Tik die kolle om die waardes te sien.',
        'A double bar graph has two bars side by side for each category, so you can compare two groups. Here blue shows the boys and orange the girls choosing three sports: soccer, netball and athletics.\n\nRead the scale on the vertical axis. The difference between two bars tells you which group has more. Tap the dots to see the values.',
      ),
      diagram: {
        svg: DOUBLE_BAR,
        parts: [
          { id: 'b1', x: barTop(0, 0, 12)[0], y: barTop(0, 0, 12)[1], name: B('Sokker, seuns: 12', 'Soccer, boys: 12'), info: B('12 seuns kies sokker. Dogters: 10, dus 2 minder.', '12 boys choose soccer. Girls: 10, so 2 fewer.') },
          { id: 'g1', x: barTop(0, 1, 10)[0], y: barTop(0, 1, 10)[1], name: B('Sokker, dogters: 10', 'Soccer, girls: 10'), info: B('Altesaam in sokker: 22.', 'Total in soccer: 22.') },
          { id: 'b2', x: barTop(1, 0, 9)[0], y: barTop(1, 0, 9)[1], name: B('Netbal, seuns: 9', 'Netball, boys: 9'), info: B('Hier het die dogters meer as die seuns.', 'Here the girls have more than the boys.') },
          { id: 'g2', x: barTop(1, 1, 14)[0], y: barTop(1, 1, 14)[1], name: B('Netbal, dogters: 14', 'Netball, girls: 14'), info: B('14 − 9 = 5 meer dogters as seuns. Altesaam: 23.', '14 − 9 = 5 more girls than boys. Total: 23.') },
          { id: 'b3', x: barTop(2, 0, 15)[0], y: barTop(2, 0, 15)[1], name: B('Atletiek, seuns: 15', 'Athletics, boys: 15'), info: B('Die hoogste staaf op die grafiek.', 'The tallest bar on the graph.') },
          { id: 'g3', x: barTop(2, 1, 11)[0], y: barTop(2, 1, 11)[1], name: B('Atletiek, dogters: 11', 'Athletics, girls: 11'), info: B('Altesaam in atletiek: 26.', 'Total in athletics: 26.') },
        ],
      },
    },
    {
      title: B('Modus, mediaan en gemiddelde', 'Mode, median and mean'),
      text: B(
        'Data: 4, 7, 7, 9, 12.\n• Modus: die waarde wat die meeste voorkom: 7.\n• Mediaan: die middelste waarde as die data in volgorde is: 7.\n• Gemiddelde: totaal ÷ aantal waardes: (4 + 7 + 7 + 9 + 12) ÷ 5 = 39 ÷ 5 = 7,8.\n• Omvang: grootste − kleinste = 12 − 4 = 8.\n\nSit die data altyd eers in volgorde voordat jy die mediaan kies.',
        'Data: 4, 7, 7, 9, 12.\n• Mode: the value that occurs most often: 7.\n• Median: the middle value when the data is in order: 7.\n• Mean: total ÷ number of values: (4 + 7 + 7 + 9 + 12) ÷ 5 = 39 ÷ 5 = 7,8.\n• Range: biggest − smallest = 12 − 4 = 8.\n\nAlways put the data in order first before you pick the median.',
      ),
      pic: 'abacus',
    },
    {
      title: B('Die mediaan wanneer daar ŉ ewe aantal is', 'The median when there is an even number'),
      text: B(
        'Wanneer daar ŉ ewe aantal waardes is, is daar twee in die middel. Die mediaan is halfpad tussen hulle.\n\nData: 3, 5, 8, 10. Die middelste twee is 5 en 8. Halfpad: (5 + 8) ÷ 2 = 6,5.\n\nData in ongeordende vorm: 12, 5, 9, 3, 7. Orden: 3, 5, 7, 9, 12. Die mediaan is 7, nie die middelste een in die oorspronklike lys (9) nie.',
        'When there is an even number of values, two lie in the middle. The median is halfway between them.\n\nData: 3, 5, 8, 10. The middle two are 5 and 8. Halfway: (5 + 8) ÷ 2 = 6,5.\n\nData in a mixed-up order: 12, 5, 9, 3, 7. Put in order: 3, 5, 7, 9, 12. The median is 7, not the middle one in the original list (9).',
      ),
      pic: 'input-numbers',
    },
    {
      title: B('Watter gemiddelde pas die beste?', 'Which average fits best?'),
      text: B(
        'Skoenmaats in ŉ groep: 4, 4, 5, 5, 5, 6, 12. Een groot waarde (12) trek die gemiddelde op: 41 ÷ 7 ≈ 5,9. Maar die modus en mediaan is albei 5, wat beter wys wat tipies is.\n\nGebruik die mediaan of modus wanneer daar ŉ vreemde groot of klein waarde is. Gebruik die gemiddelde wanneer die waardes ongeveer ewe verspreid is, soos toetspunte.',
        'Shoe sizes in a group: 4, 4, 5, 5, 5, 6, 12. One big value (12) pulls the mean up: 41 ÷ 7 ≈ 5,9. But the mode and median are both 5, which shows better what is typical.\n\nUse the median or mode when there is an odd big or small value. Use the mean when values are fairly evenly spread, like test marks.',
      ),
      pic: 'athletic-shoe',
    },
    {
      title: B('Gemiddelde van groepe en tabelle', 'Averages of groups and tables'),
      text: B(
        'Klas A se gemiddelde toetspunt is 62 en klas B s’n is 58: gemiddeld het A beter gevaar.\n\nWanneer data in ŉ tabel met tellings staan, vermenigvuldig elke waarde met sy telling. Skoengroottes: 5 (2 pare), 6 (3 pare), 7 (1 paar). Totaal: 5 × 2 + 6 × 3 + 7 × 1 = 35 en 35 ÷ 6 ≈ 5,8.\n\nAs jy die gemiddelde en die aantal ken: totaal = gemiddelde × aantal.',
        'Class A’s mean test mark is 62 and class B’s is 58: on average A did better.\n\nWhen data is in a table with counts, multiply each value by its count. Shoe sizes: 5 (2 pairs), 6 (3 pairs), 7 (1 pair). Total: 5 × 2 + 6 × 3 + 7 × 1 = 35 and 35 ÷ 6 ≈ 5,8.\n\nIf you know the mean and the number of values: total = mean × number.',
      ),
      pic: 'bar-chart',
      fun: B('Die "gemiddelde" gesin in ŉ opname het dalk 2,3 kinders, maar geen regte gesin het 0,3 van ŉ kind nie!', 'The "average" family in a survey may have 2,3 children, but no real family has 0,3 of a child!'),
    },
  ],
  asks: [
    kn(1, ['Wat is die modus van 3, 5, 5, 8, 9?', 'What is the mode of 3, 5, 5, 8, 9?'], '5', ['3', '8', '6'], ['5 kom twee keer voor, die meeste.', '5 occurs twice, the most often.']),
    k(1, ['Hoe bereken jy die gemiddelde?', 'How do you work out the mean?'], ['Tel al die waardes by en deel deur hoeveel waardes daar is.', 'Add all the values and divide by how many values there are.'], [['Kies die middelste waarde.', 'Pick the middle value.'], ['Kies die waarde wat die meeste voorkom.', 'Pick the value that occurs most often.'], ['Trek die kleinste van die grootste af.', 'Subtract the smallest from the largest.']], ['Gemiddelde = totaal ÷ aantal.', 'Mean = total ÷ number.']),
    kn(1, ['Wat is die omvang van 4, 7, 7, 9, 12?', 'What is the range of 4, 7, 7, 9, 12?'], '8', ['12', '7', '5'], ['12 − 4 = 8.', '12 − 4 = 8.']),
    k(1, ['Hoekom het ŉ dubbele staafgrafiek twee stawe langs mekaar?', 'Why does a double bar graph have two bars side by side?'], ['Om twee groepe vir dieselfde kategorie te vergelyk', 'To compare two groups for the same category'], [['Om dit mooier te maak', 'To make it prettier'], ['Om die gemiddelde te wys', 'To show the mean'], ['Omdat een staaf nie genoeg ruimte het nie', 'Because one bar does not have enough space']], ['Die kleure en ligging laat jou groepe vergelyk.', 'The colours and positions let you compare groups.']),
    kn(2, ['Wat is die mediaan van 4, 7, 7, 9, 12?', 'What is the median of 4, 7, 7, 9, 12?'], '7', ['9', '7,8', '39'], ['Die middelste van vyf getalle in volgorde is die derde: 7.', 'The middle of five numbers in order is the third: 7.']),
    kn(2, ['Wat is die gemiddelde van 4, 7, 7, 9, 12?', 'What is the mean of 4, 7, 7, 9, 12?'], '7,8', ['7', '39', '9,75'], ['39 ÷ 5 = 7,8.', '39 ÷ 5 = 7,8.']),
    kn(2, ['Wat is die mediaan van 3, 5, 8, 10?', 'What is the median of 3, 5, 8, 10?'], '6,5', ['5', '8', '6'], ['Halfpad tussen 5 en 8: (5 + 8) ÷ 2 = 6,5.', 'Halfway between 5 and 8: (5 + 8) ÷ 2 = 6,5.']),
    k(2, ['ŉ Grafiek wys seuns (12, 9, 15) en dogters (10, 14, 11) vir sokker, netbal en atletiek. Watter sport het die meeste leerders altesaam?', 'A graph shows boys (12, 9, 15) and girls (10, 14, 11) for soccer, netball and athletics. Which sport has the most learners altogether?'], ['Atletiek (26)', 'Athletics (26)'], [['Sokker (22)', 'Soccer (22)'], ['Netbal (23)', 'Netball (23)'], ['Almal is gelyk.', 'All are equal.']], ['15 + 11 = 26; sokker: 22; netbal: 23.', '15 + 11 = 26; soccer: 22; netball: 23.']),
    kn(2, ['Dieselfde grafiek: hoeveel leerders is dit altesaam?', 'The same graph: how many learners is that altogether?'], '71', ['36', '35', '81'], ['Seuns: 12 + 9 + 15 = 36; dogters: 10 + 14 + 11 = 35; 36 + 35 = 71.', 'Boys: 12 + 9 + 15 = 36; girls: 10 + 14 + 11 = 35; 36 + 35 = 71.']),
    kn(2, ['Wat is die modus van 2, 4, 4, 6, 6, 6, 9?', 'What is the mode of 2, 4, 4, 6, 6, 6, 9?'], '6', ['4', '5', '9'], ['6 kom drie keer voor.', '6 occurs three times.']),
    kn(3, ['Wat is die mediaan van 12, 5, 9, 3, 7?', 'What is the median of 12, 5, 9, 3, 7?'], '7', ['9', '7,2', '3'], ['Orden eers: 3, 5, 7, 9, 12. Die middelste is 7.', 'Order first: 3, 5, 7, 9, 12. The middle one is 7.']),
    k(3, ['Klas A se gemiddelde toetspunt is 62 en klas B s’n is 58. Watter klas het gemiddeld beter gevaar?', 'Class A’s mean test mark is 62 and class B’s is 58. Which class did better on average?'], ['Klas A', 'Class A'], [['Klas B', 'Class B'], ['Albei ewe goed', 'Both equally well'], ['Mens kan nie sê nie', 'You cannot tell']], ['62 is meer as 58.', '62 is more than 58.']),
    k(3, ['Skoengroottes: 4, 4, 5, 5, 5, 6, 12. Watter gemiddelde word die meeste deur die 12 opgetrek?', 'Shoe sizes: 4, 4, 5, 5, 5, 6, 12. Which average is pulled up most by the 12?'], ['Die gemiddelde (≈ 5,9)', 'The mean (≈ 5,9)'], [['Die mediaan (5)', 'The median (5)'], ['Die modus (5)', 'The mode (5)'], ['Geen een nie', 'None of them']], ['Mediaan en modus bly 5; die gemiddelde styg tot ongeveer 5,9.', 'Median and mode stay 5; the mean rises to about 5,9.']),
    kn(3, ['Wat is die gemiddelde van 6, 8, 10, 12?', 'What is the mean of 6, 8, 10, 12?'], '9', ['10', '8', '36'], ['6 + 8 + 10 + 12 = 36; 36 ÷ 4 = 9.', '6 + 8 + 10 + 12 = 36; 36 ÷ 4 = 9.']),
    kn(3, ['Die gemiddelde van 5 getalle is 8. Wat is hul totaal?', 'The mean of 5 numbers is 8. What is their total?'], '40', ['13', '8', '5'], ['Totaal = gemiddelde × aantal = 8 × 5 = 40.', 'Total = mean × number = 8 × 5 = 40.']),
    kn(3, ['Temperature van Maandag tot Vrydag: 18, 21, 19, 24, 23 °C. Wat is die mediaan?', 'Temperatures Monday to Friday: 18, 21, 19, 24, 23 °C. What is the median?'], '21 °C', ['19 °C', '23 °C', '24 °C'], ['Orden: 18, 19, 21, 23, 24. Die middelste is 21.', 'Order: 18, 19, 21, 23, 24. The middle one is 21.']),
    kn(4, ['Thandi se gemiddelde na 4 toetse is 70. Na ŉ vyfde toets is dit 72. Wat het sy in die vyfde toets gekry?', 'Thandi’s mean after 4 tests is 70. After a fifth test it is 72. What did she score in the fifth test?'], '80', ['72', '70', '82'], ['Totaal eers: 4 × 70 = 280. Daarna: 5 × 72 = 360. 360 − 280 = 80.', 'Total at first: 4 × 70 = 280. Afterwards: 5 × 72 = 360. 360 − 280 = 80.']),
    kn(4, ['Die gemiddelde van drie getalle is 10. Twee van hulle is 7 en 9. Wat is die derde?', 'The mean of three numbers is 10. Two of them are 7 and 9. What is the third?'], '14', ['10', '12', '16'], ['Totaal = 30; 30 − 7 − 9 = 14.', 'Total = 30; 30 − 7 − 9 = 14.']),
    k(4, ['Klas A se punte: 5, 6, 6, 7, 8. Klas B se punte: 3, 6, 7, 8, 9. Watter stelling is waar?', 'Class A’s marks: 5, 6, 6, 7, 8. Class B’s marks: 3, 6, 7, 8, 9. Which statement is true?'], ['Klas B het die hoër gemiddelde en die hoër mediaan.', 'Class B has the higher mean and the higher median.'], [['Klas A het die hoër gemiddelde.', 'Class A has the higher mean.'], ['Albei klasse het dieselfde mediaan.', 'Both classes have the same median.'], ['Klas A het die hoër mediaan.', 'Class A has the higher median.']], ['A: gemiddelde 6,4, mediaan 6. B: gemiddelde 6,6, mediaan 7.', 'A: mean 6,4, median 6. B: mean 6,6, median 7.']),
    k(4, ['Aisha sê die mediaan van 9, 2, 7, 4, 5 is 7 (die middelste getal in die lys). Wat het sy vergeet?', 'Aisha says the median of 9, 2, 7, 4, 5 is 7 (the middle number in the list). What did she forget?'], ['Om die getalle eers in volgorde te sit; die mediaan is 5.', 'To put the numbers in order first; the median is 5.'], [['Om die getalle bymekaar te tel.', 'To add the numbers.'], ['Dat die mediaan altyd die grootste getal is.', 'That the median is always the biggest number.'], ['Niks; 7 is reg.', 'Nothing; 7 is correct.']], ['2, 4, 5, 7, 9: die middelste is 5.', '2, 4, 5, 7, 9: the middle one is 5.']),
    k(4, ['Stel A (9, 10, 11) en stel B (5, 10, 15) het albei ŉ gemiddelde van 10. Watter stelling is waar?', 'Set A (9, 10, 11) and set B (5, 10, 15) both have a mean of 10. Which statement is true?'], ['B het die groter omvang: sy waardes is meer verspreid.', 'B has the bigger range: its values are more spread out.'], [['A het die groter omvang.', 'A has the bigger range.'], ['Hulle het dieselfde omvang.', 'They have the same range.'], ['B het ŉ groter gemiddelde.', 'B has a bigger mean.']], ['Omvang A: 2. Omvang B: 10.', 'Range of A: 2. Range of B: 10.']),
    kn(5, ['Die gemiddelde van vyf getalle is 20. Een getal, 50, word verwyder. Wat is die gemiddelde van die oorblywende vier?', 'The mean of five numbers is 20. One number, 50, is removed. What is the mean of the remaining four?'], '12,5', ['10', '15', '30'], ['Totaal 100; 100 − 50 = 50; 50 ÷ 4 = 12,5.', 'Total 100; 100 − 50 = 50; 50 ÷ 4 = 12,5.']),
    k(5, ['In die dubbele staafgrafiek: seuns 12, 9, 15 en dogters 10, 14, 11 vir sokker, netbal en atletiek. In watter sport is die verskil tussen seuns en dogters die grootste?', 'In the double bar graph: boys 12, 9, 15 and girls 10, 14, 11 for soccer, netball and athletics. In which sport is the difference between boys and girls the biggest?'], ['Netbal (verskil 5)', 'Netball (difference 5)'], [['Sokker (verskil 2)', 'Soccer (difference 2)'], ['Atletiek (verskil 4)', 'Athletics (difference 4)'], ['Almal het dieselfde verskil.', 'All have the same difference.']], ['Verskille: 2, 5 en 4.', 'Differences: 2, 5 and 4.']),
    kn(5, ['ŉ Winkel verkoop skoene: grootte 4 (2 pare), 5 (6 pare), 6 (9 pare), 7 (3 pare). Wat is die gemiddelde grootte?', 'A shop sells shoes: size 4 (2 pairs), 5 (6 pairs), 6 (9 pairs), 7 (3 pairs). What is the mean size?'], '5,65', ['5,5', '6', '5,95'], ['Totaal: 8 + 30 + 54 + 21 = 113; pare: 20. 113 ÷ 20 = 5,65.', 'Total: 8 + 30 + 54 + 21 = 113; pairs: 20. 113 ÷ 20 = 5,65.'], 'athletic-shoe'),
  ],
};
