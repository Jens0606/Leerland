// Course "tech" (Technology), coverage units 32-: design communication, making skills, sustainable design and communication technology (CAPS design and make skills 2.7, SA3).
import { B } from './kit';
import type { Ask, Both, CapsRef, Unit } from './kit';

type P = [string, string];
const W = (x: P): Both => B(x[0], x[1]);
/** A compact question: hardness, question, right answer, three wrong answers, why, optional picture. */
const A = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: W(q), a: W(a), wrong: [W(w[0]), W(w[1]), W(w[2])], why: W(why), hard, ...(pic ? { pic } : {}),
});
const NST = 'Natural Sciences and Technology';
const cap = (grade: number, term: 1 | 2 | 3 | 4 | undefined, topic: string): CapsRef => ({ grade, ...(term ? { term } : {}), subject: NST, topic });
const S = 'stroke="#333" stroke-width="2"';

/** an arrow from (x1,y1) to (x2,y2) with a head at the end */
const arrow = (x1: number, y1: number, x2: number, y2: number, col = '#666', head = 9): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => (x2 - head * Math.cos(ang + d)).toFixed(1);
  const hy = (d: number) => (y2 - head * Math.sin(ang + d)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 4 * Math.cos(ang)).toFixed(1)}" y2="${(y2 - 4 * Math.sin(ang)).toFixed(1)}" stroke="${col}" stroke-width="3"/>` +
    `<polygon points="${x2},${y2} ${hx(0.45)},${hy(0.45)} ${hx(-0.45)},${hy(-0.45)}" fill="${col}"/>`;
};

// ---------- diagram: three views of a stepped block ----------
const viewsSvg =
  `<rect width="400" height="300" fill="#fff"/>` +
  // top view
  `<rect x="40" y="96" width="120" height="60" fill="#e3f2fd" ${S}/><path d="M100 96 V156" stroke="#333" stroke-width="2"/>` +
  // front view (stepped)
  `<polygon points="40,230 160,230 160,170 100,170 100,200 40,200" fill="#ffe0b2" ${S}/>` +
  // side view
  `<rect x="190" y="170" width="60" height="60" fill="#c8e6c9" ${S}/>` +
  // projection guide lines
  `<path d="M40 160 V196 M160 160 V166 M190 166 H164 M190 232 H164" stroke="#90a4ae" stroke-width="1.5" stroke-dasharray="4 4"/>` +
  // dimension line under front view
  arrow(40, 252, 160, 252, '#e53935', 7) + arrow(160, 252, 40, 252, '#e53935', 7) +
  `<path d="M40 232 V256 M160 232 V256" stroke="#e53935" stroke-width="1.5"/>` +
  // pictorial (oblique)
  `<polygon points="270,120 370,120 370,70 320,70 320,95 270,95" fill="#ffe0b2" ${S}/>` +
  `<polygon points="320,70 370,70 392,52 342,52" fill="#fff3e0" ${S}/><polygon points="370,70 392,52 392,102 370,120" fill="#ffcc80" ${S}/><polygon points="270,95 320,95 342,77 292,77" fill="#fff3e0" ${S}/><polygon points="320,95 342,77 342,52 320,70" fill="#ffcc80" ${S}/>`;

const unitDrawing: Unit = {
  id: 'tech-drawing',
  title: B('Ontwerptekeninge: skets, aansigte en skaal', 'Design drawings: sketches, views and scale'),
  blurb: B('’n Goeie tekening vertel ’n maker presies wat om te bou. Leer skets, benoem, meet en skaal.', 'A good drawing tells a maker exactly what to build. Learn to sketch, label, measure and scale.'),
  pic: 'triangular-ruler',
  ages: ['9-11'],
  caps: [
    cap(4, undefined, 'Skills: Design - show how something should be done by drawing (brief, specifications, constraints)'),
    cap(5, undefined, 'Skills: Communication - written, oral, visual and graphic forms'),
    cap(6, undefined, 'Skills: Design, make and evaluate; presenting a design'),
  ],
  pages: [
    {
      title: B('Hoekom teken ontwerpers?', 'Why do designers draw?'),
      pic: 'pencil',
      text: B(
        'Woorde alleen is dikwels nie genoeg om ’n voorwerp te beskryf nie. ’n Skets is ’n vinnige, losse tekening om idees te toets. Dit kos amper niks, en jy kan baie idees probeer voordat jy materiale mors.\n\n’n Werktekening is netjies en akkuraat. Dit wys die vorm, die maatte en die dele sodat ’n ander persoon dit kan maak. Skets eers; kies die beste idee; teken dan die werktekening.',
        'Words alone are often not enough to describe an object. A sketch is a quick, loose drawing to try out ideas. It costs almost nothing, and you can try many ideas before wasting materials.\n\nA working drawing is neat and accurate. It shows the shape, the measurements and the parts so that another person can make it. Sketch first; choose the best idea; then draw the working drawing.'),
    },
    {
      title: B('Voor-, bo- en sy-aansig', 'Front, top and side views'),
      pic: 'triangular-ruler',
      text: B(
        'Ontwerpers wys ’n voorwerp uit verskillende kante. Die vooraansig is wat jy sien as jy reg voor kyk. Die bo-aansig (plan) is wat jy van bo sien. Die syaansig is wat jy van die kant sien. Die aansigte pas by mekaar: die bo-aansig lê bo die vooraansig, en die syaansig langsaan.\n\nDie rooi lyn is ’n maatlyn: dit wys hoe lank iets is, met pyle by die punte. ’n Prent met diepte, soos by die regterkant, heet ’n skuinstekening.',
        'Designers show an object from different sides. The front view is what you see looking straight at it. The top view (plan) is what you see from above. The side view is what you see from the side. The views line up: the top view lies above the front view, and the side view next to it.\n\nThe red line is a dimension line: it shows how long something is, with arrows at the ends. A picture with depth, like the one at the right, is called an oblique drawing.'),
      diagram: {
        svg: viewsSvg,
        parts: [
          { id: 'pictorial', x: 330, y: 100, name: B('Skuinstekening', 'Oblique drawing'), info: B('Wys die voorwerp met diepte, soos ’n foto.', 'Shows the object with depth, like a photo.') },
          { id: 'front', x: 100, y: 215, name: B('Vooraansig', 'Front view'), info: B('Die trapprofiel van voor: een laag en een hoë deel.', 'The stepped profile from the front: one low and one high part.') },
          { id: 'top', x: 70, y: 126, name: B('Bo-aansig (plan)', 'Top view (plan)'), info: B('’n Reghoek van bo; die lyn wys waar die trap is.', 'A rectangle from above; the line shows where the step is.') },
          { id: 'side', x: 220, y: 200, name: B('Syaansig', 'Side view'), info: B('Van die kant gesien is die hoogste deel ’n reghoek.', 'Seen from the side, the tallest part is a rectangle.') },
          { id: 'dim', x: 100, y: 252, name: B('Maatlyn', 'Dimension line'), info: B('Wys die lengte van die voorwerp.', 'Shows the length of the object.') },
        ],
      },
    },
    {
      title: B('Skets, benoem en verduidelik', 'Sketch, label and explain'),
      pic: 'memo',
      text: B(
        'Goeie sketse is groot, duidelik en benoem. Gebruik pyle en byskrifte vir dele, materiale en maatte. Wys die bewegingsrigting met ’n pyl. Teken ’n ontplofde aansig (exploded view) as jy wil wys hoe dele inmekaarpas: die dele word effens uitmekaar getrek.\n\nSkryf by wat belangrik is: waarvoor dit is, watter materiaal en hoe groot. Teken drie verskillende idees en kies die beste een met jou spesifikasies (byvoorbeeld koste, sterkte, grootte).',
        'Good sketches are big, clear and labelled. Use arrows and labels for parts, materials and measurements. Show the direction of movement with an arrow. Draw an exploded view if you want to show how parts fit together: the parts are pulled slightly apart.\n\nWrite down what matters: what it is for, which material and how big. Draw three different ideas and choose the best one with your specifications (for example cost, strength, size).'),
    },
    {
      title: B('Maatte en skaal', 'Measurements and scale'),
      pic: 'straight-ruler',
      text: B(
        'Groot dinge pas nie op papier nie, so ons teken op skaal. Skaal 1 : 10 beteken dat 1 cm op die tekening 10 cm in die werklikheid is. By skaal 1 : 1 is die tekening net so groot soos die ding. By 2 : 1 is die tekening twee keer so groot, handig vir klein dele.\n\nVoorbeeld: ’n tafel is 120 cm lank. Teken dit op skaal 1 : 10, en die tekening is 120 ÷ 10 = 12 cm. Skryf altyd die eenhede by en die skaal onder die tekening.',
        'Big things do not fit on paper, so we draw to scale. Scale 1 : 10 means that 1 cm on the drawing is 10 cm in real life. At scale 1 : 1 the drawing is the same size as the thing. At 2 : 1 the drawing is twice as big, handy for small parts.\n\nExample: a table is 120 cm long. Draw it at scale 1 : 10 and the drawing is 120 ÷ 10 = 12 cm. Always write the units and the scale under the drawing.'),
    },
    {
      title: B('Kommunikeer jou ontwerp', 'Communicate your design'),
      pic: 'speech-balloon',
      text: B(
        'Elke ontwerp word aan ander gewys: die kliënt, die span en die klas. Gebruik ’n ontwerpmap (portefeulje) met die opdrag, sketse, werktekening, materiaallys en toetsresultate.\n\nWanneer jy aanbied, vertel in volgorde: die probleem, jou idee, hoe dit werk, die toets en wat jy verbeter het. Wys die model, die tekening en die grafiek. Luister na vrae en maak aantekeninge: dit kan jou volgende verbetering wees.',
        'Every design is shown to others: the client, the team and the class. Use a design folio (portfolio) with the brief, sketches, working drawing, materials list and test results.\n\nWhen you present, tell it in order: the problem, your idea, how it works, the test and what you improved. Show the model, the drawing and the graph. Listen to questions and make notes: they may be your next improvement.'),
    },
  ],
  asks: [
    A(1, ['Wat is ’n skets?', 'What is a sketch?'], ['’n Vinnige, losse tekening om idees te toets', 'A quick, loose drawing to try out ideas'], [['’n Akkurate tekening met alle maatte vir die maker', 'An accurate drawing with all measurements for the maker'], ['’n Foto van die klaar produk by die winkel', 'A photo of the finished product in the shop'], ['’n Lys van al die materiale wat jy gekoop het', 'A list of all the materials that you bought']], ['Sketse is vinnig en goedkoop.', 'Sketches are quick and cheap.']),
    A(1, ['Wat sien jy in ’n bo-aansig?', 'What do you see in a top view?'], ['Die voorwerp van bo af', 'The object from above'], [['Die voorwerp van agter af', 'The object from behind'], ['Die voorwerp van binne af', 'The object from inside'], ['Net die kleur van die voorwerp', 'Only the colour of the object']], ['Bo-aansig is ook ’n plan.', 'The top view is also a plan.']),
    A(1, ['Waarvoor gebruik ons ’n maatlyn?', 'What do we use a dimension line for?'], ['Om die lengte van iets te wys', 'To show the length of something'], [['Om die kleur van iets te wys', 'To show the colour of something'], ['Om die gewig van iets te wys', 'To show the weight of something'], ['Om die prys van iets te wys', 'To show the price of something']], ['Pyle by die punte wys waar die maat begin en eindig.', 'Arrows at the ends show where the measurement begins and ends.']),
    A(1, ['Wat beteken skaal 1 : 1?', 'What does scale 1 : 1 mean?'], ['Die tekening is net so groot soos die werklike ding', 'The drawing is exactly as big as the real thing'], [['Die tekening is tien keer kleiner as die ding self', 'The drawing is ten times smaller than the thing itself'], ['Die tekening is twee keer so groot as die ding self', 'The drawing is twice as big as the thing itself'], ['Die tekening het geen skaal en geen eenhede nie', 'The drawing has no scale and no units']], ['1 : 1 is werklike grootte.', '1 : 1 is real size.']),

    A(2, ['Wat is ’n werktekening?', 'What is a working drawing?'], ['’n Netjiese, akkurate tekening met maatte om te maak', 'A neat, accurate drawing with measurements for making'], [['’n Vinnige krabbel sonder enige maatte of detail', 'A quick scribble without any measurements or detail'], ['’n Strokiesprent oor die lewe van die ontwerper', 'A comic strip about the life of the designer'], ['’n Brief aan die klant met die prys van die werk', 'A letter to the client with the price of the work']], ['Die maker bou daarvolgens.', 'The maker builds from it.']),
    A(2, ['Hoe lê die aansigte by mekaar?', 'How do the views line up?'], ['Bo-aansig bo die vooraansig; syaansig langsaan', 'Top view above the front view; side view next to it'], [['Alle aansigte lê in ’n ry en volg geen reël nie', 'All the views lie in a row and follow no rule'], ['Syaansig bo die vooraansig en bo-aansig langsaan', 'Side view above the front view and top view next to it'], ['Vooraansig bo en al die ander aansigte onder dit', 'Front view above and all the other views below it']], ['Die lyne pas by mekaar.', 'The lines match up.']),
    A(2, ['Wat is ’n skuinstekening (oblique)?', 'What is an oblique drawing?'], ['’n Prent wat diepte wys, soos ’n foto', 'A picture that shows depth, like a photo'], [['’n Tekening van net die onderkant van die ding', 'A drawing of only the underside of the thing'], ['’n Tabel van maatte met kolomme en rye', 'A table of measurements with columns and rows'], ['’n Grafiek met staafhoogtes vir elke toets', 'A graph with bar heights for each test']], ['Die diepte word met skuins lyne getoon.', 'The depth is shown with slanted lines.']),
    A(2, ['Wat is ’n ontplofde aansig?', 'What is an exploded view?'], ['Dele effens uitmekaar getrek om te wys hoe dit pas', 'Parts pulled slightly apart to show how it fits'], [['’n Prent van iets wat gebreek het en uitmekaargeval het', 'A picture of something that has broken and fallen apart'], ['’n Tekening van ’n vuurwerk wat in die lug bars', 'A drawing of a firework bursting in the sky'], ['’n Sketsboek vol krabbels van allerhande dinge', 'A sketchbook full of scribbles of all kinds of things']], ['Dit wys hoe dele inmekaarpas.', 'It shows how parts fit together.']),
    A(2, ['Hoe wys jy die rigting van beweging op ’n skets?', 'How do you show the direction of movement on a sketch?'], ['Met ’n pyl', 'With an arrow'], [['Met ’n ander kleur potlood alleen', 'With a different coloured pencil alone'], ['Met ’n stippellyn sonder punte', 'With a dotted line without ends'], ['Dit kan nie gewys word nie', 'It cannot be shown']], ['Pyle wys rigting.', 'Arrows show direction.']),
    A(2, ['Wat is ’n ontwerpmap?', 'What is a design folio?'], ['’n Versameling van opdrag, sketse, tekening en toetse', 'A collection of the brief, sketches, drawing and tests'], [['’n Boek met stories oor beroemde ontwerpers van lank gelede', 'A book with stories about famous designers of long ago'], ['’n Kas vir gereedskap en materiale in die werkswinkel', 'A cupboard for tools and materials in the workshop'], ['’n Lys van winkels in die dorp wat materiale verkoop', 'A list of shops in town that sell materials']], ['Die map wys die hele ontwerpproses.', 'The folio shows the whole design process.']),

    A(3, ['’n Tafel is 120 cm lank. Hoe lank is dit op skaal 1 : 10 op papier?', 'A table is 120 cm long. How long is it on paper at scale 1 : 10?'], ['12 cm', '12 cm'], [['1,2 cm', '1,2 cm'], ['120 cm', '120 cm'], ['1 200 cm', '1 200 cm']], ['120 ÷ 10 = 12.', '120 ÷ 10 = 12.']),
    A(3, ['Hoekom teken ontwerpers drie verskillende sketse voor hulle kies?', 'Why do designers draw three different sketches before choosing?'], ['Sketse is goedkoop, so jy kan die beste idee kies', 'Sketches are cheap, so you can pick the best idea'], [['Omdat een skets altyd verkeerd is en nie werk nie', 'Because one sketch is always wrong and does not work'], ['Omdat die onderwyser net drie sketse mag sien en merk', 'Because the teacher may only see and mark three sketches'], ['Sodat jy daarna nie meer hoef te toets of te evalueer nie', 'So that afterwards you no longer need to test or evaluate']], ['Vergelyk opsies voor jy materiaal gebruik.', 'Compare options before you use material.']),
    A(3, ['Wat moet by ’n goeie skets benoem word?', 'What should be labelled on a good sketch?'], ['Dele, materiale en maatte', 'Parts, materials and measurements'], [['Net die naam van die ontwerper alleen', 'Only the name of the designer alone'], ['Net die datum van die dag', 'Only the date of the day'], ['Niks, ’n tekening praat vir homself', 'Nothing, a drawing speaks for itself']], ['Byskrifte maak ’n tekening duidelik.', 'Labels make a drawing clear.']),
    A(3, ['By skaal 2 : 1 is ’n klein onderdeel 5 mm lank in die werklikheid. Hoe lank is dit op papier?', 'At scale 2 : 1 a small part is 5 mm long in real life. How long is it on paper?'], ['10 mm', '10 mm'], [['2,5 mm', '2,5 mm'], ['5 mm', '5 mm'], ['7 mm', '7 mm']], ['2 : 1 beteken dubbel so groot: 5 × 2 = 10.', '2 : 1 means twice as big: 5 × 2 = 10.']),
    A(3, ['Watter stappe is in die regte volgorde?', 'Which steps are in the right order?'], ['Skets, kies, werktekening, maak, toets', 'Sketch, choose, working drawing, make, test'], [['Maak, skets, toets, werktekening, kies', 'Make, sketch, test, working drawing, choose'], ['Toets, werktekening, skets, maak, kies', 'Test, working drawing, sketch, make, choose'], ['Werktekening, toets, kies, skets, maak', 'Working drawing, test, choose, sketch, make']], ['Idees eerste; maak ná die plan.', 'Ideas first; making after the plan.']),
    A(3, ['Waarom skryf jy die skaal onder ’n tekening?', 'Why do you write the scale under a drawing?'], ['Sodat ’n ander die werklike grootte kan bereken', 'So that another person can work out the real size'], [['Net om die blad vol te maak en mooi te laat lyk', 'Just to fill up the page and make it look nice'], ['Omdat skaal die kleur van die tekening aandui en wys', 'Because scale shows the colour of the drawing'], ['Dit hoef nie; almal raai maar net die werklike grootte', 'It is not needed; everyone just guesses the real size']], ['Sonder skaal kan niemand die maatte bereken nie.', 'Without scale nobody can work out the measurements.']),

    A(4, ['’n Klaskamer is 8 m lank. Op ’n plan is dit 16 cm lank. Wat is die skaal?', 'A classroom is 8 m long. On a plan it is 16 cm long. What is the scale?'], ['1 : 50', '1 : 50'], [['1 : 5', '1 : 5'], ['1 : 500', '1 : 500'], ['1 : 8', '1 : 8']], ['8 m = 800 cm; 800 ÷ 16 = 50.', '8 m = 800 cm; 800 ÷ 16 = 50.']),
    A(4, ['Op skaal 1 : 20 is ’n tekening van ’n deur 10 cm hoog. Hoe hoog is die werklike deur?', 'At scale 1 : 20 a drawing of a door is 10 cm high. How high is the real door?'], ['200 cm', '200 cm'], [['2 cm', '2 cm'], ['30 cm', '30 cm'], ['20 000 cm', '20 000 cm']], ['10 × 20 = 200 cm.', '10 × 20 = 200 cm.']),
    A(4, ['Die vooraansig van ’n voorwerp is ’n reghoek en die bo-aansig is ’n sirkel. Watter voorwerp is dit?', 'The front view of an object is a rectangle and the top view is a circle. Which object is it?'], ['’n Silinder soos ’n blik', 'A cylinder like a tin'], [['’n Kubus soos ’n dobbelsteen', 'A cube like a dice'], ['’n Bol soos ’n sokkerbal', 'A sphere like a football'], ['’n Piramide van sand', 'A pyramid of sand']], ['’n Silinder is van die kant ’n reghoek en van bo ’n sirkel.', 'A cylinder is a rectangle from the side and a circle from above.']),
    A(4, ['Jou ontwerp het twee goeie sketse. Een kos R20 en een R50. Die spesifikasie sê hoogstens R30. Watter kies jy?', 'Your design has two good sketches. One costs R20 and one R50. The specification says R30 at most. Which do you choose?'], ['Die een van R20', 'The one of R20'], [['Die een van R50, want duur is beter', 'The one of R50, because expensive is better'], ['Albei ewe goed, want koste tel nie', 'Both equally good, because cost does not count'], ['Nie een nie, want jy kan nie kies nie', 'Neither, because you cannot choose']], ['Die spesifikasie bepaal die keuse.', 'The specification decides the choice.']),
    A(4, ['Hoekom word ’n model ook gebruik as jy reeds ’n werktekening het?', 'Why is a model also used when you already have a working drawing?'], ['’n Model wys probleme wat ’n tekening misgekyk het', 'A model shows problems that a drawing missed'], [['’n Model maak die tekening onnodig en jy kan dit weggooi', 'A model makes the drawing unnecessary and you can throw it away'], ['Modelle is altyd goedkoper as sketse', 'Models are always cheaper than sketches'], ['’n Model is net om vir mense te wys wat jy gemaak het', 'A model is only to show people what you made']], ['Toets in drie dimensies wys foute vroeg.', 'Testing in three dimensions shows faults early.']),

    A(5, ['Twee ontwerpers teken dieselfde tafel. Een skryf geen skaal nie. Hoekom kan die maker die tafel tog verkeerd bou?', 'Two designers draw the same table. One writes no scale. Why might the maker build the table wrongly?'], ['Hy weet nie hoeveel groter die tafel is nie', 'He does not know how much bigger the table is'], [['Tafels kan nooit uit ’n tekening gebou word nie, nie eens met skaal nie', 'Tables can never be built from a drawing, not even with a scale'], ['Hy moet die kleur van die papier as die maat gebruik', 'He must use the colour of the paper as the measurement'], ['Die tekening is te netjies en mooi om werklik gebruik te word', 'The drawing is too neat and pretty to be actually used']], ['Skaal verbind die tekening aan die werklike grootte.', 'Scale links the drawing to the real size.']),
    A(5, ['’n Ontwerper vergeet die syaansig. Watter probleem kan dit gee?', 'A designer forgets the side view. What problem might this cause?'], ['Die maker weet nie hoe diep die voorwerp van die kant is nie', 'The maker does not know how deep the object is from the side'], [['Die voorwerp sal in die verkeerde kleur gebou word deur die maker', 'The object will be built in the wrong colour by the maker'], ['Die maker sal die ontwerper nooit weer kan bel of sien nie', 'The maker will never be able to phone or see the designer again'], ['Daar is geen probleem nie, want die vooraansig dek alles', 'There is no problem, because the front view covers everything']], ['Een aansig wys nie alle maatte nie.', 'One view does not show all the dimensions.']),
    A(5, ['Hoekom is ’n skets nie genoeg om ’n brug op ’n skool te bou nie?', 'Why is a sketch not enough to build a bridge at a school?'], ['Dit mis die maatte en detail wat bouers nodig het', 'It lacks the measurements and detail builders need'], [['Sketse is wettig glad nie toegelaat vir brûe nie', 'Sketches are not legally allowed at all for bridges'], ['’n Skets is altyd te mooi en netjies om gebruik te word', 'A sketch is always too pretty and neat to be used'], ['Brûe kan nooit van enige soort tekeninge gebou word nie', 'Bridges can never be built from any kind of drawings']], ['Ontwerp begin met sketse en eindig met werktekeninge.', 'Design begins with sketches and ends with working drawings.']),
  ],
};

// ---------- diagram: a tool board ----------
let toolSvg = `<rect width="400" height="300" fill="#efebe9"/>`;
// ruler
toolSvg += `<rect x="24" y="40" width="108" height="26" fill="#ffe082" ${S}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${34 + i * 10} 40 v${i % 5 === 0 ? 12 : 7}" stroke="#333" stroke-width="1.5"/>`).join('');
// scissors
toolSvg += `<ellipse cx="190" cy="96" rx="12" ry="9" fill="none" stroke="#e53935" stroke-width="5"/><ellipse cx="190" cy="62" rx="12" ry="9" fill="none" stroke="#e53935" stroke-width="5"/><path d="M200 90 L260 50 M200 68 L260 106" stroke="#78909c" stroke-width="6" stroke-linecap="round"/>`;
// hammer
toolSvg += `<rect x="300" y="50" width="60" height="22" rx="4" fill="#78909c" ${S}/><rect x="324" y="70" width="12" height="70" rx="3" fill="#a1887f" ${S}/>`;
// saw
toolSvg += `<polygon points="30,230 130,230 130,172 30,196" fill="#cfd8dc" ${S}/><path d="M30 230${' l5 8 l5 -8'.repeat(10)}" fill="none" stroke="#333" stroke-width="1.5"/><rect x="130" y="188" width="36" height="38" rx="8" fill="#a1887f" ${S}/>`;
// goggles
toolSvg += `<path d="M190 214 H290" stroke="#546e7a" stroke-width="6"/><circle cx="216" cy="214" r="20" fill="#b3e5fc" fill-opacity="0.8" ${S}/><circle cx="264" cy="214" r="20" fill="#b3e5fc" fill-opacity="0.8" ${S}/>`;
// glue and tape
toolSvg += `<circle cx="336" cy="208" r="26" fill="#ffee58" ${S}/><circle cx="336" cy="208" r="11" fill="#efebe9" ${S}/>`;

const unitMaking: Unit = {
  id: 'tech-making-skills',
  title: B('Maak met sorg: gereedskap, verbindings en veiligheid', 'Make with care: tools, joints and safety'),
  blurb: B('Meet, merk, sny en verbind reg. En bly veilig terwyl jy dit doen.', 'Measure, mark, cut and join correctly. And stay safe while you do it.'),
  pic: 'hammer-and-wrench',
  ages: ['6-8', '9-11'],
  caps: [
    cap(4, undefined, 'Skills: Make - using suitable materials and tools (measuring, cutting, folding, rolling, joining)'),
    cap(5, undefined, 'Skills: Make - using suitable materials and tools (measuring, cutting, folding, rolling, joining)'),
    cap(6, undefined, 'Skills: Make - using suitable materials and tools (measuring, cutting, folding, rolling, joining)'),
  ],
  pages: [
    {
      title: B('Meet twee keer, sny een keer', 'Measure twice, cut once'),
      pic: 'straight-ruler',
      text: B(
        'Goeie maakwerk begin met akkurate metings. Gebruik ’n liniaal of meetband en begin by die nul. Merk met ’n potlood. Kontroleer jou maat twee keer voordat jy sny: ’n fout kan nie “teruggesny” word nie.\n\nGebruik ’n vierkant of hoeklyn vir regte hoeke en ’n passer vir sirkels. Voor jy begin, lees jou tekening en plan die volgorde van die werk.',
        'Good making starts with accurate measuring. Use a ruler or tape measure and start at zero. Mark with a pencil. Check your measurement twice before you cut: a mistake cannot be “un-cut”.\n\nUse a set square for right angles and compasses for circles. Before you start, read your drawing and plan the order of the work.'),
    },
    {
      title: B('Die regte gereedskap vir die werk', 'The right tool for the job'),
      pic: 'hammer-and-wrench',
      text: B(
        'Skêr sny papier en karton. ’n Vlymskerp mes saam met ’n snymat sny dik karton netjies. ’n Saag sny hout en plastiek; vas dit eers met ’n klamp. ’n Hamer slaan spykers in; ’n skroewedraaier draai skroewe. ’n Passer en liniaal teken en meet.\n\nVouwe maak papier styf, en rol maak buise. Elke gereedskap het ’n werk. As jy die verkeerde een gebruik, werk dit swak en kan jy seerkry.',
        'Scissors cut paper and card. A craft knife with a cutting mat cuts thick card neatly. A saw cuts wood and plastic; fix it first with a clamp. A hammer drives nails; a screwdriver turns screws. Compasses and a ruler draw and measure.\n\nFolds make paper stiff, and rolling makes tubes. Each tool has a job. If you use the wrong one, it works badly and you can get hurt.'),
      diagram: {
        svg: toolSvg,
        parts: [
          { id: 'ruler', x: 78, y: 53, name: B('Liniaal', 'Ruler'), info: B('Meet en trek reguit lyne.', 'Measures and draws straight lines.') },
          { id: 'scissors', x: 230, y: 78, name: B('Skêr', 'Scissors'), info: B('Sny papier, karton en stof.', 'Cuts paper, card and fabric.') },
          { id: 'hammer', x: 330, y: 60, name: B('Hamer', 'Hammer'), info: B('Slaan spykers in hout.', 'Drives nails into wood.') },
          { id: 'saw', x: 82, y: 212, name: B('Saag', 'Saw'), info: B('Sny hout en plastiek; vas dit met ’n klamp.', 'Cuts wood and plastic; fix it with a clamp.') },
          { id: 'goggles', x: 240, y: 214, name: B('Veiligheidsbril', 'Safety goggles'), info: B('Beskerm jou oë teen spaanders en stof.', 'Protect your eyes from splinters and dust.') },
          { id: 'tape', x: 336, y: 208, name: B('Kleefband', 'Sticky tape'), info: B('Verbind dele vinnig, maar nie vir swaar las nie.', 'Joins parts quickly, but not for heavy loads.') },
        ],
      },
    },
    {
      title: B('Maniere om dele te verbind', 'Ways to join parts'),
      pic: 'paperclip',
      text: B(
        'Kies ’n verbinding wat by die las pas. Kleefband en gom is vinnig, maar gom het tyd nodig om te droog. Papiersplitpenne laat dele draai, goed vir skarniere en gewrigte. Spykers en skroewe hou hout vas; skroewe kan weer uitgedraai word. Draad en tou bind stokke styf aan mekaar.\n\nBeweegbare dele (soos wiele) moet nie vasgelym word nie. Vaste dele (soos ’n raam) moet styf wees. Toets die verbinding voor jy dit vertrou.',
        'Choose a joint that suits the load. Tape and glue are quick, but glue needs time to dry. Split pins let parts turn, good for hinges and joints. Nails and screws hold wood; screws can be turned out again. Wire and string tie sticks tightly together.\n\nMoving parts (like wheels) must not be glued fast. Fixed parts (like a frame) must be rigid. Test a joint before you trust it.'),
    },
    {
      title: B('Veilig werk', 'Working safely'),
      pic: 'warning',
      text: B(
        'Veiligheid kom eerste. Dra ’n veiligheidsbril as jy saag of hamer. Bind lang hare vas en moet nie los klere dra nie. Klamp jou werk vas en hou albei hande agter die snyrand. Sny weg van jou liggaam. Dra gereedskap met die punt na onder.\n\nWerk op ’n skoon, ordelike tafel. Moet nooit speel met skerp gereedskap nie. Sê dadelik vir die onderwyser as iemand seerkry. Maak skoon: bêre gereedskap en gooi afval in die regte houer.',
        'Safety comes first. Wear safety goggles when you saw or hammer. Tie back long hair and do not wear loose clothes. Clamp your work and keep both hands behind the cutting edge. Cut away from your body. Carry tools with the point down.\n\nWork on a clean, tidy table. Never play with sharp tools. Tell the teacher at once if someone is hurt. Clean up: put tools away and put waste in the right bin.'),
    },
    {
      title: B('Ontwerp, maak en evalueer: ’n voorbeeld', 'Design, make and evaluate: an example'),
      pic: 'clipboard',
      text: B(
        'Voorbeeld: maak ’n boekstut van karton wat 3 boeke regop hou. Jy kies karton en gom, meet 4 stukke van 10 cm × 15 cm, vou dit tot ’n driehoek, gom dit vas en laat droog.\n\nToets: hou dit drie boeke regop? Voldoen dit aan die spesifikasie (maks. R10, maak in een uur)? Evalueer en verbeter. Skryf neer wat verkeerd gegaan het: te veel gom, sleg gevou? Elke maker leer uit foute.',
        'Example: make a bookend from card that holds 3 books upright. You choose card and glue, measure 4 pieces of 10 cm × 15 cm, fold them into a triangle, glue them and let them dry.\n\nTest: does it hold three books upright? Does it meet the specification (max. R10, made in one hour)? Evaluate and improve. Write down what went wrong: too much glue, badly folded? Every maker learns from mistakes.'),
    },
  ],
  asks: [
    A(1, ['Waarmee sny jy papier en karton veilig?', 'What do you use to cut paper and card safely?'], ['’n Skêr', 'Scissors'], [['’n Hamer', 'A hammer'], ['’n Skroewedraaier', 'A screwdriver'], ['’n Potlood', 'A pencil']], ['Skêr is vir papier en karton.', 'Scissors are for paper and card.']),
    A(1, ['Wat dra jy om jou oë te beskerm as jy saag?', 'What do you wear to protect your eyes when you saw?'], ['’n Veiligheidsbril', 'Safety goggles'], [['’n Pet', 'A cap'], ['Handskoene sonder vingers', 'Gloves without fingers'], ['’n Das', 'A scarf']], ['Spaanders kan jou oë beseer.', 'Splinters can hurt your eyes.']),
    A(1, ['Waarmee meet jy lengte?', 'What do you use to measure length?'], ['’n Liniaal of meetband', 'A ruler or tape measure'], [['’n Hamer met ’n houthandvatsel', 'A hammer with a wooden handle'], ['’n Saag vir hout en plastiek', 'A saw for wood and plastic'], ['’n Verfkwas vir groot oppervlaktes', 'A paintbrush for big surfaces']], ['Meet met ’n liniaal.', 'Measure with a ruler.']),
    A(1, ['Waarmee slaan jy ’n spyker in hout?', 'What do you use to drive a nail into wood?'], ['’n Hamer', 'A hammer'], [['’n Skêr', 'Scissors'], ['’n Liniaal', 'A ruler'], ['’n Passer', 'Compasses']], ['’n Hamer slaan spykers.', 'A hammer drives nails.']),

    A(2, ['Wat beteken “meet twee keer, sny een keer”?', 'What does “measure twice, cut once” mean?'], ['Kontroleer voor jy sny: ’n fout is blywend', 'Check before cutting: a mistake is permanent'], [['Sny elke stuk twee keer sodat dit baie sterker is', 'Cut every piece twice so that it is much stronger'], ['Meet net aan een kant van die stuk en raai die res', 'Measure only on one side of the piece and guess the rest'], ['Meet nooit nie, net sny reguit en gou deur', 'Never measure, just cut straight and quickly through']], ['Foute in materiaal kos tyd en geld.', 'Mistakes in material cost time and money.']),
    A(2, ['Waarom word ’n saag se werk eers vasgeklamp?', 'Why is the work clamped before sawing?'], ['Dit beweeg nie en jou hande bly veilig', 'It does not move and your hands stay safe'], [['Dit maak die hout sagter en makliker om te sny', 'It makes the wood softer and easier to cut'], ['Dit maak die saag self skerper terwyl jy werk', 'It makes the saw itself sharper while you work'], ['Dit is net ’n ou gewoonte sonder ’n goeie rede', 'It is just an old habit without a good reason']], ['Vasgeklampte werk bly stil.', 'Clamped work stays still.']),
    A(2, ['Watter verbinding laat dele draai?', 'Which joint lets parts turn?'], ['’n Papiersplitpen', 'A split pin'], [['Gom wat droog is', 'Dried glue'], ['’n Hoop kleefband', 'A lot of tape'], ['’n Spyker wat vasgeslaan is', 'A nail that is hammered in']], ['Splitpenne is goed vir skarniere.', 'Split pins are good for hinges.']),
    A(2, ['Moet wiele op ’n voertuig vasgelym word aan die liggaam?', 'Should wheels on a vehicle be glued to the body?'], ['Nee, die as moet vry kan draai', 'No, the axle must be free to turn'], [['Ja, so stewig as moontlik', 'Yes, as firmly as possible'], ['Ja, maar net met kleefband', 'Yes, but only with tape'], ['Nee, wiele hoef glad nie te draai nie', 'No, wheels do not need to turn at all']], ['Vasgelymde wiele rol nie.', 'Glued wheels do not roll.']),
    A(2, ['Hoe dra jy skêr veilig?', 'How do you carry scissors safely?'], ['Met die punt na onder, by die handvatsels', 'With the point down, held by the handles'], [['Met die punt na bo terwyl jy dit rond swaai', 'With the point up while you swing it around'], ['Met die lemme oop in jou sak of broek', 'With the blades open in your pocket or trousers'], ['Rennend na ’n vriend toe met die punt vooruit', 'Running to a friend with the point forwards']], ['Punt na onder voorkom beserings.', 'Point down prevents injuries.']),
    A(2, ['Wat doen jy as iemand seerkry in die werkswinkel?', 'What do you do if someone gets hurt in the workshop?'], ['Sê dadelik vir die onderwyser', 'Tell the teacher at once'], [['Wag tot die les verby is en vra dan iemand', 'Wait until the lesson is over and then ask someone'], ['Hou dit geheim en moenie iemand vertel nie', 'Keep it secret and do not tell anyone'], ['Gaan na die speelgrond en vergeet daarvan', 'Go to the playground and forget about it']], ['Hulp moet dadelik kom.', 'Help must come at once.']),

    A(3, ['Hoekom word los hare vasgebind in ’n werkswinkel?', 'Why is loose hair tied back in a workshop?'], ['Dit kan in masjiene of gereedskap vasvang', 'It can get caught in machines or tools'], [['Om die hare mooier en netjieser te laat lyk', 'To make the hair look nicer and neater'], ['Om die hare warm en droog te hou terwyl jy werk', 'To keep the hair warm and dry while you work'], ['Omdat hare vir die hout gevaarlik en skadelik is', 'Because hair is dangerous and harmful for the wood']], ['Los hare en klere kan vasvang.', 'Loose hair and clothes can catch.']),
    A(3, ['Watter verbinding is die beste vir ’n raam wat swaar moet dra?', 'Which joint is best for a frame that must carry a heavy load?'], ['Skroewe of spykers met gom', 'Screws or nails with glue'], [['Net ’n stukkie kleefband om alles vas te hou', 'Just a piece of tape to hold everything'], ['Net ’n papierknip om die dele saam te hou', 'Just a paperclip to hold the parts together'], ['Net ’n rekkie om die dele vas te maak', 'Just a rubber band to fasten the parts']], ['Swaar las vra ’n sterk verbinding.', 'A heavy load needs a strong joint.']),
    A(3, ['Hoekom neem gom tyd om te werk?', 'Why does glue need time to work?'], ['Dit moet droog word en hard word', 'It must dry and harden'], [['Dit moet eers warm word', 'It must first get warm'], ['Dit moet in die son in ’n ander kleur verander', 'It must change colour in the sun'], ['Dit werk net in die nag', 'It works only at night']], ['Droog en verhard gee sterkte.', 'Drying and hardening give strength.']),
    A(3, ['Waarvoor gebruik jy ’n vlymskerp mes saam met ’n snymat?', 'What do you use a craft knife with a cutting mat for?'], ['Om dik karton netjies en veilig te sny', 'To cut thick card neatly and safely'], [['Om hout vinnig deur te saag', 'To saw quickly through wood'], ['Om spykers in hout in te slaan', 'To drive nails into wood'], ['Om water in ’n beker te meet', 'To measure water in a cup']], ['Die mat beskerm die tafel en die lem.', 'The mat protects the table and the blade.']),
    A(3, ['Waarom werk jy op ’n skoon, ordelike tafel?', 'Why do you work on a clean, tidy table?'], ['Jy sien gevare en jou werk is akkurater', 'You see hazards and your work is more accurate'], [['Dit maak die tafel mooier vir foto’s van die werk', 'It makes the table nicer for photos of the work'], ['Dit hou die gereedskap stomp en van minder nut', 'It keeps the tools blunt and of less use'], ['Onordelike tafels is gewoonlik baie veiliger', 'Untidy tables are usually much safer']], ['Orde voorkom ongelukke.', 'Order prevents accidents.']),
    A(3, ['Watter gereedskap pas by die werk? Spyker in hout inslaan', 'Which tool matches the job? Driving a nail into wood'], ['Hamer', 'Hammer'], [['Passer', 'Compasses'], ['Skêr', 'Scissors'], ['Liniaal', 'Ruler']], ['Hamer en spyker werk saam.', 'Hammer and nail work together.']),

    A(4, ['Jy maak ’n boekstut en dit val om met drie boeke. Wat is die beste verbetering?', 'You make a bookend and it tips over with three books. What is the best improvement?'], ['Maak die basis breër en voeg ’n driehoek by', 'Make the base wider and add a triangle'], [['Die boeke ligter maak deur bladsye uit te skeur', 'Make the books lighter by tearing out pages'], ['Dit opsy vee en nooit weer probeer nie', 'Push it aside and never try again'], ['Dit hoër maak sodat dit swaarder bo is', 'Make it taller so that it is heavier at the top']], ['’n Wye basis en ’n driehoek maak dit stabiel.', 'A wide base and a triangle make it stable.']),
    A(4, ['Vier stukke van 10 cm × 15 cm word gesny. Wat is die totale lengte van die lang kante as hulle in ’n ry lê?', 'Four pieces of 10 cm × 15 cm are cut. What is the total length of the long sides if laid in a row?'], ['60 cm', '60 cm'], [['40 cm', '40 cm'], ['25 cm', '25 cm'], ['150 cm', '150 cm']], ['4 × 15 = 60 cm.', '4 × 15 = 60 cm.']),
    A(4, ['’n Model se wiele sit met gom vas aan die as en die as aan die liggaam. Dit rol nie. Waarom?', 'A model’s wheels are glued to the axle and the axle to the body. It does not roll. Why?'], ['Die as kan nie vry in sy houer draai nie', 'The axle cannot turn freely in its holder'], [['Die wiele is te rond', 'The wheels are too round'], ['Die model is te lig om te rol', 'The model is too light to roll'], ['Gom is slegter as splitpenne vir alle werk', 'Glue is worse than split pins for all jobs']], ['Die as moet in ’n strooitjie of gat vry draai.', 'The axle must turn freely in a straw or hole.']),
    A(4, ['Die spesifikasie sê: maks. R10 en een uur. Jy gebruik R6 en 80 minute. Wat is die evaluering?', 'The specification says: max. R10 and one hour. You use R6 and 80 minutes. What is the evaluation?'], ['Koste is reg, tyd te lank; beplan beter', 'Cost is right, time too long; plan better'], [['Albei is reg omdat R6 minder as R10 is', 'Both are right because R6 is less than R10'], ['Albei is verkeerd en die model het gefaal', 'Both are wrong and the model has failed'], ['Tyd tel nie in tegnologie nie, net die prys', 'Time does not count in technology, only the price']], ['Elke spesifikasie word apart nagegaan.', 'Each specification is checked separately.']),
    A(4, ['Hoekom is skroewe soms beter as spykers?', 'Why are screws sometimes better than nails?'], ['Skroewe kan weer uitgedraai word', 'Screws can be turned out again'], [['Skroewe is altyd sagter as spykers', 'Screws are always softer than nails'], ['Skroewe hoef nie in hout te gaan nie', 'Screws do not need to go into wood'], ['Skroewe is gemaak van papier', 'Screws are made of paper']], ['Uitdraai maak herstel moontlik.', 'Turning out makes repair possible.']),

    A(5, ['Twee leerders bou dieselfde toring. Een meet twee keer, die ander een keer. Albei se torings wip. Wat leer dit?', 'Two learners build the same tower. One measures twice, the other once. Both towers wobble. What does this teach?'], ['Meting alleen is nie genoeg nie; kyk ook na die ontwerp', 'Measuring alone is not enough; check the design too'], [['Meet maak nooit enigsins saak nie', 'Measuring never matters at all'], ['Torings kan nooit werklik stabiel wees nie', 'Towers can never really be stable'], ['Albei het sekerlik te veel gom gebruik', 'Both surely used too much glue']], ['Ontwerp, maak en toets saam.', 'Design, make and test work together.']),
    A(5, ['Hoekom is dit gevaarliker om met ’n stomp lem te sny as met ’n skerp een?', 'Why is it more dangerous to cut with a blunt blade than a sharp one?'], ['Jy druk harder en die lem kan gly', 'You push harder and the blade can slip'], [['Stomp lemme is warmer', 'Blunt blades are hotter'], ['Stomp lemme sny dieper met minder krag', 'Blunt blades cut deeper with less force'], ['Dit maak nie saak nie', 'It does not matter']], ['Meer krag beteken minder beheer.', 'More force means less control.']),
    A(5, ['’n Klas het net een saag vir 30 leerders. Watter plan is die veiligste en billikste?', 'A class has only one saw for 30 learners. Which plan is the safest and fairest?'], ['Groepe wissel om onder toesig, met klamp en bril', 'Groups take turns with supervision, a clamp and goggles'], [['Almal gryp die saag gelyktydig en saag saam', 'Everyone grabs the saw at the same time and saws together'], ['Die vinnigste leerder gebruik dit altyd en alleen', 'The fastest learner always uses it alone'], ['Saag sonder toesig na skool wanneer almal weg is', 'Saw without supervision after school when everyone has gone']], ['Reëls en toesig hou almal veilig.', 'Rules and supervision keep everyone safe.']),
  ],
};

// ---------- diagram: the life cycle of a product (loop) ----------
const cyc = [[200, 52], [322, 132], [276, 247], [124, 247], [78, 132]];
const cycFill = ['#c8e6c9', '#bbdefb', '#fff9c4', '#ffccbc', '#d1c4e9'];
let cycSvg = '';
for (let i = 0; i < 5; i++) {
  const [x1, y1] = cyc[i];
  const [x2, y2] = cyc[(i + 1) % 5];
  const ang = Math.atan2(y2 - y1, x2 - x1);
  cycSvg += arrow(Math.round(x1 + 36 * Math.cos(ang)), Math.round(y1 + 36 * Math.sin(ang)), Math.round(x2 - 38 * Math.cos(ang)), Math.round(y2 - 38 * Math.sin(ang)), '#777');
}
cyc.forEach(([x, y], i) => { cycSvg += `<circle cx="${x}" cy="${y}" r="32" fill="${cycFill[i]}" ${S}/>`; });
cycSvg += `<circle cx="200" cy="150" r="24" fill="#fff" ${S}/><path d="M188 150 q12 -14 24 0 M212 150 q-12 14 -24 0" fill="none" stroke="#2e7d32" stroke-width="4"/>`;

const unitSustainable: Unit = {
  id: 'tech-sustainable-design',
  title: B('Volhoubare ontwerp: van grondstof tot herwinning', 'Sustainable design: from raw material to recycling'),
  blurb: B('Elke produk het ’n lewensiklus. Hoe ontwerp ons dinge wat die omgewing en mense help?', 'Every product has a life cycle. How do we design things that help the environment and people?'),
  pic: 'recycling-symbol',
  ages: ['6-8', '9-11'],
  caps: [
    cap(4, undefined, 'Introduction: Science, technology and society (positive and negative impacts)'),
    cap(5, undefined, 'Introduction: Technology, the environment and indigenous knowledge'),
    cap(6, undefined, 'Introduction: Citizenship and responsibility for the environment'),
  ],
  pages: [
    {
      title: B('Die lewensiklus van ’n produk', 'The life cycle of a product'),
      pic: 'recycling-symbol',
      text: B(
        'Elke produk begin as grondstof, word gemaak, gebruik en eendag weggegooi of herwin. Dit is die lewensiklus. By elke stap word energie en materiaal gebruik en ontstaan afval.\n\nVolhoubaar beteken dat ons vandag se behoeftes bevredig sonder om hulpbronne vir die volgende geslag op te gebruik. ’n Goeie ontwerper dink aan al vyf stappe, nie net aan die produk self nie.',
        'Every product begins as a raw material, is made, used and one day thrown away or recycled. That is the life cycle. At every step energy and material are used and waste is created.\n\nSustainable means meeting today’s needs without using up resources for the next generation. A good designer thinks about all five steps, not just the product itself.'),
      diagram: {
        svg: cycSvg,
        parts: [
          { id: 'raw', x: 200, y: 52, name: B('Grondstof', 'Raw material'), info: B('Hout, sand, olie, erts: uit die natuur gehaal.', 'Wood, sand, oil, ore: taken from nature.') },
          { id: 'make', x: 322, y: 132, name: B('Vervaardig', 'Manufacture'), info: B('Die produk word gemaak; dit gebruik energie en water.', 'The product is made; it uses energy and water.') },
          { id: 'use', x: 276, y: 247, name: B('Gebruik', 'Use'), info: B('Hoe lank dit hou, bepaal hoeveel afval daar kom.', 'How long it lasts decides how much waste there is.') },
          { id: 'end', x: 124, y: 247, name: B('Einde van gebruik', 'End of use'), info: B('Weggooi, hergebruik of herwin?', 'Throw away, reuse or recycle?') },
          { id: 'recycle', x: 78, y: 132, name: B('Herwin', 'Recycle'), info: B('Die materiaal word weer ’n grondstof vir nuwe produkte.', 'The material becomes a raw material for new products again.') },
        ],
      },
    },
    {
      title: B('Vermeerder, hergebruik, herwin', 'Reduce, reuse, recycle'),
      pic: 'recycling-symbol',
      text: B(
        'Die beste afval is afval wat nie bestaan nie. Verminder (reduce): gebruik minder materiaal en minder verpakking. Hergebruik (reuse): gebruik dieselfde ding weer, soos ’n glasbottel wat gevul word. Herwin (recycle): maak die materiaal in ’n nuwe produk, soos ou papier tot nuwe papier. Herstel (repair) help ook.\n\nPrioriteit: eers verminder, dan hergebruik, laastens herwin. Herwinning vra energie en is nie so goed soos om niks weg te gooi nie.',
        'The best waste is waste that does not exist. Reduce: use less material and less packaging. Reuse: use the same thing again, like a glass bottle that is refilled. Recycle: make the material into a new product, like old paper into new paper. Repair helps too.\n\nPriority: first reduce, then reuse, and recycle last. Recycling needs energy and is not as good as throwing nothing away.'),
    },
    {
      title: B('Goeie en slegte gevolge', 'Good and bad effects'),
      pic: 'balance-scale',
      text: B(
        'Tegnologie het positiewe gevolge (skoon water, medisyne, vervoer, werk) en negatiewe gevolge (besoedeling, afval, verlies van natuur). Plastiek is nuttig, maar plastiekafval bly lank. Selfone is nuttig, maar elektroniese afval bevat giftige metale as dit nie reg hanteer word nie.\n\nOm ’n produk te evalueer, vra: wie baat? Wie ly skade? Wat gebeur met die afval? Kan dit herstel word? Onder biologies afbreekbaar verstaan ons dat mikrobes dit mettertyd afbreek, soos papier en kos, maar nie die meeste plastiek nie.',
        'Technology has positive effects (clean water, medicine, transport, jobs) and negative effects (pollution, waste, loss of nature). Plastic is useful, but plastic waste lasts a long time. Cellphones are useful, but electronic waste contains toxic metals if it is not handled properly.\n\nTo evaluate a product, ask: who benefits? Who is harmed? What happens to the waste? Can it be repaired? Biodegradable means microbes break it down over time, like paper and food, but not most plastics.'),
    },
    {
      title: B('Ontwerp slim', 'Design smart'),
      pic: 'light-bulb',
      text: B(
        'Slim ontwerpers kies materiale wat plaaslik, hernubaar of herwinbaar is. Hulle maak produkte wat lank hou en herstelbaar is, gebruik minder verpakking en laat die produk maklik uitmekaar haal vir herwinning. Hulle spaar energie en water in die maak en in die gebruik.\n\nVoorbeelde: ’n waterbottel wat jy hervul; ’n sonkraglamp; ’n skool wat ou bande in speeltoestelle verander; ’n koöperasie wat mandjies van riete maak. Elke keuse maak ’n verskil.',
        'Smart designers choose materials that are local, renewable or recyclable. They make products that last long and can be repaired, use less packaging and make the product easy to take apart for recycling. They save energy and water in making and in use.\n\nExamples: a water bottle that you refill; a solar lamp; a school that turns old tyres into playground equipment; a cooperative that makes baskets from reeds. Every choice makes a difference.'),
    },
  ],
  asks: [
    A(1, ['Wat beteken herwin?', 'What does recycle mean?'], ['Die materiaal word in ’n nuwe produk verander', 'The material is made into a new product'], [['Die produk word weggegooi in die natuur', 'The product is thrown away in nature'], ['Die produk word net skoongemaak en weer gebruik', 'The product is just cleaned and used again'], ['Die produk word groter gemaak', 'The product is made bigger']], ['Herwin gee materiaal ’n nuwe lewe.', 'Recycling gives material a new life.']),
    A(1, ['Wat beteken hergebruik?', 'What does reuse mean?'], ['Dieselfde ding weer gebruik', 'Use the same thing again'], [['Dit in ’n fabriek smelt en nuut maak', 'Melt it in a factory and make it new'], ['Dit in die vullis gooi', 'Throw it in the rubbish'], ['Dit nooit gebruik nie', 'Never use it']], ['’n Glasbottel wat gevul word, is hergebruik.', 'A glass bottle that is refilled is reused.']),
    A(1, ['Wat is die eerste prioriteit?', 'What is the first priority?'], ['Verminder: gebruik minder', 'Reduce: use less'], [['Herwin alles in een slag, sonder om te sorteer', 'Recycle everything at once, without sorting'], ['Koop altyd nuut en gooi die ou weg', 'Always buy new and throw the old away'], ['Gooi alles weg wat jy nie meer wil hê nie', 'Throw away everything that you no longer want']], ['Verminder, hergebruik, herwin.', 'Reduce, reuse, recycle.']),
    A(1, ['Watter een is biologies afbreekbaar?', 'Which one is biodegradable?'], ['’n Appelskil', 'An apple peel'], [['’n Plastiekbottel', 'A plastic bottle'], ['’n Glasbottel', 'A glass bottle'], ['’n Blikkie', 'A tin can']], ['Mikrobes breek plantafval gou af.', 'Microbes break down plant waste quickly.']),

    A(2, ['Wat is die lewensiklus van ’n produk?', 'What is the life cycle of a product?'], ['Van grondstof tot gebruik en weggooi of herwin', 'From raw material to use and disposal or recycling'], [['Net die tyd wat dit in die winkel op die rak staan', 'Just the time it stands on the shelf in the shop'], ['Net die een dag wanneer dit in die fabriek gemaak word', 'Just the one day when it is made in the factory'], ['Net hoeveel geld dit kos wanneer jy dit koop', 'Just how much money it costs when you buy it']], ['Die hele pad van begin tot einde.', 'The whole path from beginning to end.']),
    A(2, ['Wat beteken volhoubaar?', 'What does sustainable mean?'], ['Dit bevredig vandag se behoeftes en spaar vir later', 'It meets today’s needs and saves for later'], [['Dit kos baie min en word deur almal gekoop', 'It costs very little and is bought by everyone'], ['Dit is baie vinnig gemaak in groot getalle', 'It is made very fast in big numbers'], ['Dit is net vir een dag bedoel en dan weg', 'It is meant for only one day and then gone']], ['Dink aan die volgende geslag.', 'Think of the next generation.']),
    A(2, ['Watter een is ’n voorbeeld van verminder?', 'Which one is an example of reduce?'], ['Minder verpakking gebruik', 'Using less packaging'], [['Alles in plastiek toedraai', 'Wrapping everything in plastic'], ['Alles meer as een keer koop', 'Buying everything more than once'], ['Ou speelgoed in die vullis gooi', 'Throwing old toys in the rubbish']], ['Verminder begin by die bron.', 'Reducing starts at the source.']),
    A(2, ['Wat is elektroniese afval (e-afval)?', 'What is electronic waste (e-waste)?'], ['Weggegooide selfone en ander toestelle', 'Thrown-away cellphones and other devices'], [['Afval van die elektriese kragstasies self', 'Waste from the electric power stations themselves'], ['Papier wat jy met ’n rekenaar uitdruk', 'Paper that you print out with a computer'], ['Net batterye wat nog elke dag werk', 'Only batteries that still work every day']], ['E-afval bevat nuttige en giftige metale.', 'E-waste contains useful and toxic metals.']),
    A(2, ['Hoekom is plastiekafval ’n probleem?', 'Why is plastic waste a problem?'], ['Dit vrot nie en bly honderde jare', 'It does not rot and lasts hundreds of years'], [['Dit is te swaar om oor ’n afstand te dra', 'It is too heavy to carry over a distance'], ['Dit los dadelik in enige water heeltemal op', 'It dissolves completely in any water at once'], ['Dit is altyd te duur om ooit te koop', 'It is always too expensive to ever buy']], ['Duursaam is skadelik as afval.', 'Durable is harmful as waste.']),
    A(2, ['Wat beteken herstel?', 'What does repair mean?'], ['’n Gebreekte ding regmaak sodat dit weer werk', 'Fix a broken thing so that it works again'], [['’n Gebreekte ding weggooi en ’n nuwe een koop', 'Throw a broken thing away and buy a new one'], ['’n Gebreekte ding in ’n kas bêre en vergeet', 'Put a broken thing in a cupboard and forget it'], ['’n Gebreekte ding groter maak as wat dit was', 'Make a broken thing bigger than it was']], ['Herstel verleng die lewe van ’n produk.', 'Repair lengthens the life of a product.']),

    A(3, ['Hoekom is hergebruik beter as herwin?', 'Why is reuse better than recycle?'], ['Dit gebruik minder energie en materiaal', 'It uses less energy and material'], [['Dit lyk altyd mooier as iets nuuts', 'It always looks nicer than something new'], ['Dit is altyd goedkoper om te koop as herwin', 'It is always cheaper to buy than to recycle'], ['Dit is nie beter as herwin of weggooi nie', 'It is not better than recycling or throwing away']], ['Herwin vra ’n fabriek en energie.', 'Recycling needs a factory and energy.']),
    A(3, ['Wat is ’n positiewe gevolg van tegnologie?', 'What is a positive effect of technology?'], ['Skoon water en medisyne vir baie mense', 'Clean water and medicine for many people'], [['Meer besoedeling in riviere en in die lug', 'More pollution in rivers and in the air'], ['Minder werk en minder geld vir almal in die land', 'Less work and less money for everyone in the country'], ['Meer afval wat nêrens heen gaan nie en bly lê', 'More waste that goes nowhere and stays put']], ['Tegnologie kan lewens verbeter.', 'Technology can improve lives.']),
    A(3, ['Waarom word ’n produk wat herstelbaar is, as volhoubaar gesien?', 'Why is a product that can be repaired seen as sustainable?'], ['Dit hou langer, so daar is minder afval', 'It lasts longer, so there is less waste'], [['Dit is altyd baie goedkoop in die winkel', 'It is always very cheap in the shop'], ['Dit is nooit weer vir enigiets nodig nie', 'It is never needed again for anything'], ['Dit gebruik geen energie om te maak nie', 'It uses no energy to make']], ['Langer lewe, minder afval.', 'Longer life, less waste.']),
    A(3, ['Wat is die probleem met ’n produk wat net een keer gebruik word en dan weggegooi word?', 'What is the problem with a product that is used once and then thrown away?'], ['Dit skep afval en gebruik gedurig nuwe stowwe', 'It creates waste and keeps using new material'], [['Dit is te sterk en daarom altyd gevaarlik', 'It is too strong and therefore always dangerous'], ['Dit is te mooi om ooit weggegooi te word', 'It is too pretty to ever be thrown away'], ['Dit kos niks en is daarom glad nie nuttig nie', 'It costs nothing and is therefore not useful at all']], ['Eenmalige gebruik is nie volhoubaar nie.', 'Single use is not sustainable.']),
    A(3, ['Watter ontwerp-keuse is die beste vir die omgewing?', 'Which design choice is best for the environment?'], ['’n Hervulbare bottel van duursame materiaal', 'A refillable bottle of durable material'], [['’n Dun plastiekbottel vir eenmalige gebruik', 'A thin plastic bottle for single use'], ['’n Bottel van gemengde materiale wat nie geskei kan word nie', 'A bottle of mixed materials that cannot be separated'], ['’n Bottel wat ná ’n week breek', 'A bottle that breaks after a week']], ['Lank hou en hervul.', 'Lasts long and is refilled.']),
    A(3, ['Wat beteken biologies afbreekbaar?', 'What does biodegradable mean?'], ['Mikrobes breek dit mettertyd af', 'Microbes break it down over time'], [['Dit kan nie verbrand of gesmelt word nie', 'It can neither be burnt nor melted'], ['Dit is gemaak van plastiek of glas', 'It is made of plastic or glass'], ['Dit word deur niks ooit afgebreek nie', 'It is never broken down by anything']], ['Papier en kos is biologies afbreekbaar.', 'Paper and food are biodegradable.']),

    A(4, ['Skool A gebruik 400 plastiekbottels per week. Dit stap oor na hervulbare bottels en gebruik 40 per week. Hoeveel minder per week?', 'School A uses 400 plastic bottles per week. It switches to refillable bottles and uses 40 per week. How many fewer per week?'], ['360', '360'], [['40', '40'], ['440', '440'], ['3 600', '3 600']], ['400 − 40 = 360.', '400 − 40 = 360.']),
    A(4, ['’n Selfoon word elke 2 jaar vervang in plaas van elke 4 jaar. Hoeveel selfone gebruik jy in 20 jaar in elke geval?', 'A cellphone is replaced every 2 years instead of every 4 years. How many phones do you use in 20 years in each case?'], ['10 teenoor 5', '10 versus 5'], [['5 teenoor 10', '5 versus 10'], ['20 teenoor 10', '20 versus 10'], ['2 teenoor 4', '2 versus 4']], ['20 ÷ 2 = 10 en 20 ÷ 4 = 5.', '20 ÷ 2 = 10 and 20 ÷ 4 = 5.']),
    A(4, ['Watter stelling oor herwin is reg?', 'Which statement about recycling is correct?'], ['Dit help, maar verminder is beter', 'It helps, but reducing is better'], [['Dit gebruik nooit energie nie', 'It never uses energy'], ['Dit is die enigste manier om afval te vermy', 'It is the only way to avoid waste'], ['Dit maak al die afval verdwyn sonder spoor', 'It makes all waste vanish without trace']], ['Die volgorde is verminder, hergebruik, herwin.', 'The order is reduce, reuse, recycle.']),
    A(4, ['’n Kooperasie maak mandjies van riete in plaas van plastieksakke. Watter voordeel is NIE reg nie?', 'A cooperative makes baskets from reeds instead of plastic bags. Which benefit is NOT right?'], ['Riete bly honderde jare in die natuur', 'Reeds stay in nature for hundreds of years'], [['Riete is hernubaar en groei weer elke jaar', 'Reeds are renewable and grow again every year'], ['Die mandjies kan herstel word as hulle skeur', 'The baskets can be repaired when they tear'], ['Dit skep werk vir mense in die gemeenskap', 'It creates work for people in the community']], ['Riete is biologies afbreekbaar.', 'Reeds are biodegradable.']),
    A(4, ['Jy evalueer ’n produk: “Wie baat? Wie ly skade? Wat gebeur met die afval?” Watter stap van die proses is dit?', 'You evaluate a product: “Who benefits? Who is harmed? What happens to the waste?” Which step of the process is it?'], ['Evalueer', 'Evaluate'], [['Ondersoek', 'Investigate'], ['Maak', 'Make'], ['Kommunikeer', 'Communicate']], ['Evalueer kyk of die oplossing werklik goed is, ook vir die omgewing.', 'Evaluating checks whether the solution is really good, also for the environment.']),

    A(5, ['Hoekom kan ’n goedkoop, eenmalige produk eintlik duurder vir die samelewing wees?', 'Why can a cheap single-use product actually cost society more?'], ['Skoonmaakkoste en natuurverlies is nie in die prys nie', 'Cleanup and nature loss costs are not in the price'], [['Goedkoop dinge is altyd van beter gehalte', 'Cheap things are always of better quality'], ['Goedkoop dinge dra nie by tot afval nie', 'Cheap things do not add to waste'], ['Prys wys alle gevolge, dus is dit nooit duurder nie', 'Price shows all effects, so it is never more expensive']], ['Verborge koste is deel van die gevolge.', 'Hidden costs are part of the effects.']),
    A(5, ['’n Ontwerper moet kies tussen ’n plastiek- en ’n hout-speelgoedtreintjie. Wat moet sy eers uitvind?', 'A designer must choose between a plastic and a wooden toy train. What must she find out first?'], ['Die lewensiklus: grondstof, maak, hou en afval', 'The life cycle: raw material, making, use, waste'], [['Net watter een mooier lyk in die winkelvenster', 'Only which one looks nicer in the shop window'], ['Net watter een die duurste prys in die winkel het', 'Only which one has the highest price in the shop'], ['Niks nie, want albei is eintlik presies gelyk', 'Nothing, because both are really exactly equal']], ['Eerlike vergelyking gebruik die hele lewensiklus.', 'An honest comparison uses the whole life cycle.']),
    A(5, ['“Herwinning los alle afvalprobleme op.” Waarom is dit nie heeltemal waar nie?', '“Recycling solves all waste problems.” Why is this not completely true?'], ['Herwin vra energie en word nie altyd gedoen nie', 'Recycling needs energy and is not always done'], [['Herwin skep nooit afval nie en vra geen werk nie', 'Recycling never creates waste and needs no work'], ['Net glas kan herwin word en niks anders nie', 'Only glass can be recycled and nothing else'], ['Herwin is verbode in Suid-Afrika', 'Recycling is forbidden in South Africa']], ['Verminder en hergebruik moet eerste kom.', 'Reduce and reuse must come first.']),
  ],
};

// ---------- diagram: sender, channel, receiver ----------
const commSvg =
  `<rect width="400" height="300" fill="#e8eaf6"/>` +
  // sender
  `<circle cx="50" cy="120" r="22" fill="#ffcc80" ${S}/><rect x="28" y="144" width="44" height="46" rx="14" fill="#90caf9" ${S}/>` +
  `<path d="M74 110 q16 -10 0 -22 M82 114 q26 -16 0 -38" stroke="#e53935" stroke-width="3" fill="none"/>` +
  // receiver
  `<circle cx="350" cy="120" r="22" fill="#d7a86e" ${S}/><rect x="328" y="144" width="44" height="46" rx="14" fill="#a5d6a7" ${S}/>` +
  // channel: wire and radio
  `<path d="M110 150 H290" stroke="#555" stroke-width="5"/><path d="M110 150 q45 -30 90 0 t90 0" stroke="#1e88e5" stroke-width="3" fill="none" stroke-dasharray="6 5"/>` +
  `<rect x="170" y="190" width="60" height="38" rx="6" fill="#ffe082" ${S}/><circle cx="188" cy="209" r="9" fill="#fff" ${S}/><path d="M206 200 h16 M206 209 h16 M206 218 h16" stroke="#333" stroke-width="2"/>` +
  // noise
  `<path d="M130 60 q14 -18 30 -6 q16 -12 28 4 q16 -2 16 14 q-4 16 -22 12 q-14 12 -30 0 q-22 4 -24 -12 q-4 -8 2 -12 z" fill="#cfd8dc" ${S}/>` +
  arrow(330, 256, 74, 256, '#e53935', 8);

const unitComm: Unit = {
  id: 'tech-communication',
  title: B('Kommunikasietegnologie: van trom tot selfoon', 'Communication technology: from drum to cellphone'),
  blurb: B('Hoe stuur mense boodskappe oor ’n afstand? Van rooksein tot vesellig.', 'How do people send messages over a distance? From smoke signals to fibre-optic light.'),
  pic: 'satellite-antenna',
  ages: ['6-8', '9-11'],
  caps: [
    cap(4, undefined, 'Introduction: Technology solves problems (communication and technological methods)'),
    cap(5, undefined, 'Introduction: Technology and society, history of technology'),
    cap(6, undefined, 'Systems and Control: Communication systems (radio waves, data from space systems)'),
  ],
  pages: [
    {
      title: B('Hoe werk kommunikasie?', 'How does communication work?'),
      pic: 'speech-balloon',
      text: B(
        'Elke kommunikasiestelsel het ’n sender, ’n boodskap, ’n kanaal en ’n ontvanger. Die sender kodeer die boodskap (in woorde, klanke of seine). Die kanaal dra dit oor die afstand. Die ontvanger ontsyfer dit en antwoord miskien: dit heet terugvoer.\n\nGeraas is enige ding wat die boodskap steur: harde klank, swak sein of ’n verkeerde taal. Ons gebruik tegnologie om kommunikasie verder, vinniger en duideliker te maak.',
        'Every communication system has a sender, a message, a channel and a receiver. The sender encodes the message (in words, sounds or signals). The channel carries it across the distance. The receiver decodes it and may answer: that is feedback.\n\nNoise is anything that disturbs the message: loud sound, a weak signal or a wrong language. We use technology to make communication go further, faster and clearer.'),
      diagram: {
        svg: commSvg,
        parts: [
          { id: 'sender', x: 50, y: 120, name: B('Sender', 'Sender'), info: B('Maak en kodeer die boodskap.', 'Creates and encodes the message.') },
          { id: 'channel', x: 200, y: 140, name: B('Kanaal', 'Channel'), info: B('Dra die boodskap: lug, draad, radiogolwe of lig.', 'Carries the message: air, wire, radio waves or light.') },
          { id: 'receiver', x: 350, y: 120, name: B('Ontvanger', 'Receiver'), info: B('Ontvang en ontsyfer die boodskap.', 'Receives and decodes the message.') },
          { id: 'noise', x: 160, y: 66, name: B('Geraas', 'Noise'), info: B('Alles wat die boodskap steur of vervorm.', 'Anything that disturbs or distorts the message.') },
          { id: 'feedback', x: 200, y: 256, name: B('Terugvoer', 'Feedback'), info: B('Die antwoord van die ontvanger terug na die sender.', 'The receiver’s answer back to the sender.') },
        ],
      },
    },
    {
      title: B('Vroeë kommunikasie', 'Early communication'),
      pic: 'drum',
      text: B(
        'Lank gelede is boodskappe met rook, vure, tromme en hardlopers gestuur. In Wes-Afrika kon sprekende tromme die toonhoogte van ’n taal naboots en boodskappe oor kilometers dra. Briewe is deur boodskappers en later deur die pos gedra.\n\nIn die 1830s en 1840s het die telegraaf elektriese seine oor drade gestuur. Morsekode gebruik kort en lang seine vir letters: S is · · · en O is — — —, dus is “SOS” · · · — — — · · ·. Die telegraaf was soveel vinniger as perde dat nuus in minute reis.',
        'Long ago messages were sent with smoke, fires, drums and runners. In West Africa talking drums could imitate the pitch of a language and carry messages over kilometres. Letters were carried by messengers and later by the post.\n\nIn the 1830s and 1840s the telegraph sent electrical signals along wires. Morse code uses short and long signals for letters: S is · · · and O is — — —, so “SOS” is · · · — — — · · ·. The telegraph was so much faster than horses that news travelled in minutes.'),
    },
    {
      title: B('Telefoon, radio en televisie', 'Telephone, radio and television'),
      pic: 'telephone-receiver',
      text: B(
        'In 1876 het Alexander Graham Bell die telefoon gepatenteer: dit verander stem in elektriese seine en weer terug in klank. Radio stuur seine sonder drade as radiogolwe: dit reis teen die spoed van lig. Televisie stuur ook beeld, en die eerste televisiediens in Suid-Afrika het in 1976 begin.\n\nSelfone is eintlik klein radio’s: hulle praat met seintorings, wat deur drade of ander radioskakels met die res van die netwerk verbind is. Suid-Afrika se eerste selfoonnetwerke het in 1994 begin.',
        'In 1876 Alexander Graham Bell patented the telephone: it changes voice into electrical signals and back into sound. Radio sends signals without wires as radio waves: they travel at the speed of light. Television also sends pictures, and the first television service in South Africa began in 1976.\n\nCellphones are really small radios: they talk to towers, which are linked by wires or other radio links to the rest of the network. South Africa’s first cellphone networks began in 1994.'),
      fun: B('Radiogolwe, soos lig, reis ongeveer 300 000 km elke sekonde.', 'Radio waves, like light, travel about 300 000 km every second.'),
    },
    {
      title: B('Digitale kommunikasie en vesels', 'Digital communication and fibre'),
      pic: 'globe-with-meridians',
      text: B(
        'Vandag word boodskappe gewoonlik digitaal gestuur: as ’n reeks 1’e en 0’e (aan en af). Hulle word in klein pakkies verdeel en kan oor drade, radiogolwe of ligvesels reis. By ’n vesellig-kabel (optiese vesel) loop ligflitse deur glasdraadjies so dun soos ’n haar.\n\nBaie van die internet se verkeer tussen lande reis deur kabels op die seebodem. Satelliete en radiogolwe bring seine na plekke sonder kabels, en ruimtetuie stuur ook data na die Aarde met radiogolwe.',
        'Today messages are usually sent digitally: as a series of 1s and 0s (on and off). They are divided into small packets and can travel over wires, radio waves or fibres of light. In a fibre-optic cable flashes of light run through glass threads as thin as a hair.\n\nMuch of the internet’s traffic between countries travels through cables on the sea floor. Satellites and radio waves bring signals to places without cables, and spacecraft also send data to Earth by radio waves.'),
    },
  ],
  asks: [
    A(1, ['Wie stuur die boodskap in ’n kommunikasiestelsel?', 'Who sends the message in a communication system?'], ['Die sender', 'The sender'], [['Die ontvanger', 'The receiver'], ['Die geraas', 'The noise'], ['Die kanaal', 'The channel']], ['Die sender begin die boodskap.', 'The sender starts the message.']),
    A(1, ['Wat is ’n kanaal?', 'What is a channel?'], ['Die weg waarlangs die boodskap reis', 'The way the message travels'], [['Die persoon wat die boodskap ontvang', 'The person who receives the message'], ['Die taal waarin die boodskap geskryf is', 'The language in which the message is written'], ['Die antwoord wat die ontvanger terugstuur', 'The answer that the receiver sends back']], ['Kanaal kan lug, draad of radiogolwe wees.', 'A channel can be air, wire or radio waves.']),
    A(1, ['Watter instrument het ’n boodskap oor kilometers in Wes-Afrika gedra?', 'Which instrument carried messages over kilometres in West Africa?'], ['Sprekende tromme', 'Talking drums'], [['Selfone met seintorings', 'Cellphones with towers'], ['Radio’s met batterye', 'Radios with batteries'], ['Rekenaars met sleutelborde', 'Computers with keyboards']], ['Tromme het die toonhoogte van die taal nagevolg.', 'Drums imitated the pitch of the language.']),
    A(1, ['Wat beteken “SOS” in Morsekode?', 'What does “SOS” look like in Morse code?'], ['· · ·  — — —  · · ·', '· · ·  — — —  · · ·'], [['— — —  · · ·  — — —', '— — —  · · ·  — — —'], ['· — ·  · — ·  · — ·', '· — ·  · — ·  · — ·'], ['· · ·  · · ·  · · ·', '· · ·  · · ·  · · ·']], ['S is drie kort, O drie lank.', 'S is three short, O is three long.']),

    A(2, ['Wat is geraas in kommunikasie?', 'What is noise in communication?'], ['Alles wat die boodskap steur', 'All that disturbs the message'], [['Net harde musiek in die agtergrond', 'Only loud music in the background'], ['Die boodskap self wat gestuur word', 'The message itself that is sent'], ['Die antwoord van die ontvanger terug', 'The answer of the receiver back']], ['Swak sein is ook geraas.', 'A weak signal is noise too.']),
    A(2, ['Wat is terugvoer?', 'What is feedback?'], ['Die ontvanger se antwoord aan die sender', 'The receiver’s answer to the sender'], [['Die eerste boodskap wat die sender stuur', 'The first message that the sender sends'], ['Die kabel wat tussen die twee loop', 'The cable that runs between the two'], ['’n Verlies van sein oor ’n lang afstand', 'A loss of signal over a long distance']], ['Terugvoer sluit die lus.', 'Feedback closes the loop.']),
    A(2, ['Wat het die telegraaf gestuur?', 'What did the telegraph send?'], ['Elektriese seine oor drade', 'Electrical signals along wires'], [['Stemme oor radiogolwe deur die lug', 'Voices over radio waves through the air'], ['Foto’s deur die lug na ’n skerm', 'Photos through the air to a screen'], ['Briewe met perde oor lang paaie', 'Letters with horses over long roads']], ['Telegrawe het Morsekode gebruik.', 'Telegrams used Morse code.']),
    A(2, ['Wat doen ’n telefoon met jou stem?', 'What does a telephone do to your voice?'], ['Dit maak elektriese seine en weer klank daarvan', 'It makes electrical signals and then sound again'], [['Dit verander dit in rook wat verder kan sien', 'It changes it into smoke that can be seen further'], ['Dit skryf dit op papier neer vir die ander kant', 'It writes it down on paper for the other side'], ['Dit maak dit stiller sodat niemand dit hoor nie', 'It makes it quieter so that nobody hears it']], ['Seine dra die stem oor afstand.', 'Signals carry the voice over distance.']),
    A(2, ['Teen watter spoed reis radiogolwe?', 'At what speed do radio waves travel?'], ['Die spoed van lig', 'The speed of light'], [['Die spoed van ’n fiets', 'The speed of a bicycle'], ['Die spoed van klank', 'The speed of sound'], ['Die spoed van ’n perd', 'The speed of a horse']], ['Radiogolwe is verwant aan lig.', 'Radio waves are related to light.']),
    A(2, ['Waardeur loop ligflitse in ’n vesellig-kabel?', 'What do flashes of light travel through in a fibre-optic cable?'], ['Dun glasdraadjies', 'Thin glass threads'], [['Dun koperdraadjies', 'Thin copper wires'], ['Rubberpype met lug', 'Rubber pipes of air'], ['Pype vol water', 'Pipes full of water']], ['Vesels dra lig soos ’n spieëlpyp.', 'Fibres carry light like a mirror pipe.']),

    A(3, ['Waarom was die telegraaf ’n deurbraak?', 'Why was the telegraph a breakthrough?'], ['Nuus kon in minute oor lang afstande reis', 'News could travel over long distances in minutes'], [['Dit kon stemme en foto’s oor die wêreld stuur', 'It could send voices and photos around the world'], ['Dit was gratis vir almal en het niks gekos nie', 'It was free for everyone and cost nothing'], ['Dit het geen drade of kabels van enige aard nodig gehad nie', 'It needed no wires or cables of any kind']], ['Voor die telegraaf het boodskappe weke geneem.', 'Before the telegraph messages took weeks.']),
    A(3, ['Hoekom word ’n selfoon ’n klein radio genoem?', 'Why is a cellphone called a small radio?'], ['Dit praat met seintorings deur radiogolwe', 'It talks to towers by radio waves'], [['Dit speel altyd net musiek en niks anders nie', 'It always plays only music and nothing else'], ['Dit werk net met drade tot by die toring', 'It works only with wires up to the tower'], ['Dit is groter en swaarder as ’n gewone radio', 'It is bigger and heavier than an ordinary radio']], ['Die sein tussen foon en toring is radio.', 'The signal between phone and tower is radio.']),
    A(3, ['Wat beteken digitaal?', 'What does digital mean?'], ['Inligting as ’n reeks 1’e en 0’e', 'Information as a series of 1s and 0s'], [['Inligting wat net met jou vingers getel word', 'Information that is counted only with your fingers'], ['Inligting wat in bakkies en kratte gebêre word', 'Information that is stored in boxes and crates'], ['Inligting wat op rooi papier gedruk word', 'Information that is printed on red paper']], ['Digitaal = syfers wat aan/af is.', 'Digital = numbers that are on/off.']),
    A(3, ['Wanneer het die eerste televisiediens in Suid-Afrika begin?', 'When did the first television service in South Africa begin?'], ['1976', '1976'], [['1876', '1876'], ['1994', '1994'], ['2010', '2010']], ['TV het in 1976 begin; selfone in 1994.', 'TV began in 1976; cellphones in 1994.']),
    A(3, ['Waarom word seine in “pakkies” gestuur?', 'Why are signals sent in “packets”?'], ['Klein stukke reis oor verskillende paaie en word weer saam', 'Small pieces travel by routes and join again'], [['Pakkies is die enigste manier om seine te sien', 'Packets are the only way to see signals'], ['Pakkies maak dit stadiger as vir een groot stuk', 'Packets make it slower than one big piece'], ['Dit gaan oor poskantore', 'It is about post offices']], ['Pakkies is doeltreffend en betroubaar.', 'Packets are efficient and reliable.']),
    A(3, ['Wat is die voordeel van ’n selfoon bo ’n draad-telefoon?', 'What is the advantage of a cellphone over a wired telephone?'], ['Jy kan dit oral gebruik waar daar ’n sein is', 'You can use it where there is a signal'], [['Dit het nooit enige sein nodig om te werk nie', 'It never needs any signal to work'], ['Dit werk sonder krag vir altyd en altyd', 'It works without power for ever and ever'], ['Dit is nooit duur om te koop of te gebruik nie', 'It is never expensive to buy or to use']], ['Draadloos beteken beweeglik.', 'Wireless means mobile.']),

    A(4, ['’n Radiosein neem 12 minute van ’n rover. Wat is die kortste tyd vir ’n antwoord om die rover te bereik ná die rover ’n foto gestuur het?', 'A radio signal takes 12 minutes from a rover. What is the shortest time for an answer to reach the rover after it sent a photo?'], ['24 minute', '24 minutes'], [['12 minute', '12 minutes'], ['6 minute', '6 minutes'], ['36 minute', '36 minutes']], ['12 heen en 12 terug = 24.', '12 there and 12 back = 24.']),
    A(4, ['Die boodskap “HELP” moet in Morse gestuur word. Elke letter neem 4 sekondes. Hoe lank in totaal?', 'The message “HELP” must be sent in Morse. Each letter takes 4 seconds. How long in total?'], ['16 sekondes', '16 seconds'], [['4 sekondes', '4 seconds'], ['8 sekondes', '8 seconds'], ['20 sekondes', '20 seconds']], ['4 letters × 4 s = 16 s.', '4 letters × 4 s = 16 s.']),
    A(4, ['Hoekom word seebodemkabels vir internasionale internet gebruik?', 'Why are sea-floor cables used for international internet?'], ['Dit dra baie data vinnig en betroubaar tussen lande', 'They carry lots of data fast between countries'], [['Satelliete bestaan glad nie en kan nie data dra nie', 'Satellites do not exist at all and cannot carry data'], ['Kabels is goedkoper as om enigiets deur lug te stuur', 'Cables are cheaper than sending anything through air'], ['Water maak seine vinniger as lig, dus gebruik ons die see', 'Water makes signals faster than light, so we use the sea']], ['Vesels het hoë kapasiteit.', 'Fibres have high capacity.']),
    A(4, ['Jy en ’n vriend gebruik 2 blikke en ’n tou. Dit werk goed totdat die tou slap hang. Wat is die geraas?', 'You and a friend use 2 cans and string. It works well until the string goes slack. What is the noise?'], ['Die slap tou wat die klank nie deurgee nie', 'The slack string that does not pass sound'], [['Die naam van jou vriend aan die ander kant', 'The name of your friend on the other side'], ['Die kleur van die twee blikke wat jy gebruik', 'The colour of the two cans that you use'], ['Die boodskap self wat jy wil stuur', 'The message itself that you want to send']], ['Die kanaal word gestuur deur ’n gespanne tou.', 'The channel needs a tight string.']),
    A(4, ['Watter volgorde van tegnologie is van oudste na nuutste?', 'Which order of technology is from oldest to newest?'], ['Tromme, telegraaf, telefoon, selfoon', 'Drums, telegraph, telephone, cellphone'], [['Selfoon, telefoon, telegraaf, tromme', 'Cellphone, telephone, telegraph, drums'], ['Telefoon, tromme, selfoon, telegraaf', 'Telephone, drums, cellphone, telegraph'], ['Telegraaf, selfoon, tromme, telefoon', 'Telegraph, cellphone, drums, telephone']], ['Elke nuwe tegnologie bou op die vorige.', 'Each new technology builds on the previous one.']),

    A(5, ['Hoekom is ’n boodskap in drie verskillende vorme (woorde, prentjie, tabel) soms beter as een?', 'Why is a message in three different forms (words, picture, table) sometimes better than one?'], ['Verskillende mense verstaan verskillende vorme beter', 'Different people understand different forms better'], [['Dit maak die boodskap net lank en vervelig om te lees', 'It only makes the message long and boring to read'], ['Een vorm is altyd genoeg vir almal wat dit ontvang', 'One form is always enough for everyone who receives it'], ['Dit is net bedoel om baie kleure in te gebruik', 'It is only meant to use a lot of colours']], ['Kommunikasie dink aan die ontvanger.', 'Communication thinks of the receiver.']),
    A(5, ['Seine word oor 3 ruimteskakels gestuur, elk met 2 uur vertraging. Hoe lank vir ’n heen-en-terug sein?', 'Signals travel over 3 space links, each with 2 hours’ delay. How long for a round trip?'], ['12 uur', '12 hours'], [['6 uur', '6 hours'], ['24 uur', '24 hours'], ['18 uur', '18 hours']], ['3 × 2 = 6 uur heen; dieselfde terug = 12.', '3 × 2 = 6 hours there; the same back = 12.']),
    A(5, ['“Elke nuwe kommunikasietegnologie vervang die vorige heeltemal.” Waarom is dit nie waar nie?', '“Each new communication technology completely replaces the previous one.” Why is this not true?'], ['Ouer tegnologie leef dikwels voort, soos radio en briewe', 'Older technology often lives on, like radio and letters'], [['Niemand gebruik ooit ouer tegnologie wanneer daar iets nuuts is nie', 'Nobody ever uses older technology when there is something new'], ['Nuwe tegnologie bestaan nie en is nog nooit uitgevind nie', 'New technology does not exist and has never been invented'], ['Net kinders gebruik nuwe tegnologie en volwassenes nooit nie', 'Only children use new technology and adults never do']], ['Tegnologie versprei oor tyd en vervang nie altyd alles nie.', 'Technology spreads over time and does not always replace everything.']),
  ],
};

// =====================================================================
export const UNITS_TECH32: Unit[] = [unitDrawing, unitMaking, unitSustainable, unitComm];
