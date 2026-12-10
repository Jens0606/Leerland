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
