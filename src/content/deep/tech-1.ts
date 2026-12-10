// Course "tech" (Technology and computing), units 1-6: design process, structures, materials, levers and linkages, gears and pulleys, circuits.
import { B } from './kit';
import type { Ask, Both, Unit } from './kit';

type P = [string, string];
const W = (x: P): Both => B(x[0], x[1]);
/** A compact question: hardness, question, right answer, three wrong answers, why, optional picture. */
const A = (hard: Ask['hard'], q: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: W(q), a: W(a), wrong: [W(w[0]), W(w[1]), W(w[2])], why: W(why), hard, ...(pic ? { pic } : {}),
});

/** an arrow from (x1,y1) to (x2,y2) with a head at the end */
const arrow = (x1: number, y1: number, x2: number, y2: number, col = '#666', head = 9): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = (d: number) => (x2 - head * Math.cos(ang + d)).toFixed(1);
  const hy = (d: number) => (y2 - head * Math.sin(ang + d)).toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 4 * Math.cos(ang)).toFixed(1)}" y2="${(y2 - 4 * Math.sin(ang)).toFixed(1)}" stroke="${col}" stroke-width="3"/>` +
    `<polygon points="${x2},${y2} ${hx(0.45)},${hy(0.45)} ${hx(-0.45)},${hy(-0.45)}" fill="${col}"/>`;
};

// ---------- diagram: the design process as a loop ----------
const loop = [[200, 52], [322, 132], [276, 247], [124, 247], [78, 132]];
const loopFills = ['#bbdefb', '#c8e6c9', '#fff9c4', '#ffe0b2', '#e1bee7'];
let loopSvg = '';
for (let i = 0; i < 5; i++) {
  const [x1, y1] = loop[i];
  const [x2, y2] = loop[(i + 1) % 5];
  const ang = Math.atan2(y2 - y1, x2 - x1);
  loopSvg += arrow(Math.round(x1 + 36 * Math.cos(ang)), Math.round(y1 + 36 * Math.sin(ang)), Math.round(x2 - 38 * Math.cos(ang)), Math.round(y2 - 38 * Math.sin(ang)), '#777');
}
loop.forEach(([x, y], i) => { loopSvg += `<circle cx="${x}" cy="${y}" r="32" fill="${loopFills[i]}" stroke="#333" stroke-width="2"/>`; });
loopSvg += `<circle cx="200" cy="150" r="22" fill="#fff" stroke="#333" stroke-width="2"/><path d="M190 150 a10 10 0 1 1 5 9" fill="none" stroke="#333" stroke-width="3"/><polygon points="188,160 197,162 193,153" fill="#333"/>`;

// ---------- diagram: a beam under load ----------
const beamSvg = `<line x1="10" y1="205" x2="390" y2="205" stroke="#8d6e63" stroke-width="4"/>
<polygon points="60,160 38,205 82,205" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<polygon points="340,160 318,205 362,205" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<path d="M60 130 Q200 160 340 130 L340 160 Q200 190 60 160 Z" fill="#ffe0b2" stroke="#333" stroke-width="2"/>
<rect x="175" y="103" width="50" height="42" rx="4" fill="#90a4ae" stroke="#333" stroke-width="2"/>
${arrow(200, 30, 200, 98, '#e53935')}
<path d="M95 152 L135 152 M105 147 L95 152 L105 157 M125 147 L135 152 L125 157" fill="none" stroke="#e53935" stroke-width="2"/>
<path d="M165 172 L100 172 M110 167 L100 172 L110 177 M155 167 L165 172 L155 177" fill="none" stroke="#1e88e5" stroke-width="2" transform="translate(130 0)"/>`;

// ---------- diagram: a square frame collapses, a braced frame stays ----------
const braceSvg = `<polygon points="30,235 130,235 160,135 60,135" fill="#ffe0b2" fill-opacity="0.5" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
<polygon points="30,235 130,235 130,135 30,135" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="6 5"/>
${arrow(5, 135, 55, 135, '#e53935')}
<circle cx="30" cy="235" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="130" cy="235" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="160" cy="135" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="60" cy="135" r="7" fill="#fff" stroke="#333" stroke-width="2"/>
<polygon points="250,235 350,235 350,135 250,135" fill="#c8e6c9" fill-opacity="0.5" stroke="#333" stroke-width="5" stroke-linejoin="round"/>
<polygon points="250,235 350,235 350,135" fill="#a5d6a7" stroke="#333" stroke-width="3" stroke-linejoin="round"/>
${arrow(210, 135, 245, 135, '#e53935')}
<circle cx="250" cy="235" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="350" cy="235" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="350" cy="135" r="7" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="250" cy="135" r="7" fill="#fff" stroke="#333" stroke-width="2"/>
<line x1="10" y1="250" x2="390" y2="250" stroke="#8d6e63" stroke-width="4"/>`;

// ---------- diagram: a lever ----------
const leverSvg = `<line x1="10" y1="220" x2="390" y2="220" stroke="#8d6e63" stroke-width="4"/>
<polygon points="120,176 95,220 145,220" fill="#bcaaa4" stroke="#333" stroke-width="2"/>
<rect x="30" y="164" width="330" height="12" rx="3" fill="#ffcc80" stroke="#333" stroke-width="2"/>
<ellipse cx="60" cy="140" rx="26" ry="22" fill="#b0bec5" stroke="#333" stroke-width="2"/>
${arrow(335, 90, 335, 160, '#e53935')}
<line x1="120" y1="240" x2="60" y2="240" stroke="#1e88e5" stroke-width="3"/><line x1="120" y1="240" x2="340" y2="240" stroke="#e53935" stroke-width="3"/>
<line x1="60" y1="232" x2="60" y2="248" stroke="#1e88e5" stroke-width="3"/><line x1="340" y1="232" x2="340" y2="248" stroke="#e53935" stroke-width="3"/><line x1="120" y1="232" x2="120" y2="248" stroke="#333" stroke-width="3"/>`;

// ---------- diagram: two meshing gears ----------
const gearSvg = `<circle cx="140" cy="150" r="70" fill="none" stroke="#f6b73c" stroke-width="12" stroke-dasharray="11 11"/>
<circle cx="140" cy="150" r="66" fill="#ffe0a3" stroke="#333" stroke-width="2"/>
<circle cx="140" cy="150" r="14" fill="#fff" stroke="#333" stroke-width="2"/>
<circle cx="250" cy="150" r="35" fill="none" stroke="#64b5f6" stroke-width="12" stroke-dasharray="11 11"/>
<circle cx="250" cy="150" r="31" fill="#bbdefb" stroke="#333" stroke-width="2"/>
<circle cx="250" cy="150" r="9" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M92 92 A68 68 0 0 1 150 80" fill="none" stroke="#e53935" stroke-width="3"/><polygon points="156,81 145,73 144,86" fill="#e53935"/>
<path d="M232 118 A36 36 0 0 0 270 120" fill="none" stroke="#e53935" stroke-width="3"/><polygon points="236,116 243,126 249,114" fill="#e53935" transform="rotate(0)"/>`;

// ---------- diagram: a simple circuit ----------
const circuitSvg = `<rect x="70" y="60" width="260" height="180" fill="none" stroke="#555" stroke-width="4"/>
<rect x="50" y="118" width="40" height="64" rx="5" fill="#fdd835" stroke="#333" stroke-width="2"/><rect x="62" y="110" width="16" height="8" fill="#9e9e9e" stroke="#333" stroke-width="2"/><rect x="50" y="150" width="40" height="8" fill="#f9a825"/>
<rect x="165" y="50" width="70" height="20" fill="#fff"/><circle cx="170" cy="60" r="5" fill="#333"/><circle cx="230" cy="60" r="5" fill="#333"/><line x1="170" y1="60" x2="218" y2="34" stroke="#333" stroke-width="5" stroke-linecap="round"/>
<circle cx="330" cy="150" r="30" fill="#fff59d" stroke="#333" stroke-width="2"/><path d="M316 164 L316 150 L324 138 L333 150 L342 138 L344 150 L344 164" fill="none" stroke="#e65100" stroke-width="2"/>
<rect x="170" y="228" width="60" height="24" rx="3" fill="#ffcc80" stroke="#333" stroke-width="2"/><path d="M178 240 l6 -8 l8 16 l8 -16 l8 16 l8 -16 l6 8" fill="none" stroke="#333" stroke-width="2"/>`;

export const UNITS_TECH1: Unit[] = [
  // =====================================================================
  {
    id: 'tech-design',
    title: B('Wat is tegnologie? Die ontwerpproses', 'What is technology? The design process'),
    blurb: B('Elke ding wat mense gemaak het om ’n probleem op te los, is tegnologie.', 'Every thing people made to solve a problem is technology.'),
    pic: 'hammer-and-wrench',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Tegnologie los probleme op', 'Technology solves problems'),
        pic: 'hammer-and-wrench',
        text: B(
          'Tegnologie is die gebruik van kennis, gereedskap en materiale om ’n probleem op te los of ’n behoefte te bevredig. ’n Potlood, ’n kraan en ’n taxi is almal tegnologie.\n\nTegnologie beteken dus nie net rekenaars en selfone nie. ’n Lepel is ook tegnologie: iemand het dit lank gelede ontwerp sodat ons warm sop kan eet sonder om ons vingers te brand.',
          'Technology is using knowledge, tools and materials to solve a problem or meet a need. A pencil, a tap and a taxi are all technology.\n\nSo technology does not only mean computers and cellphones. A spoon is technology too: someone designed it long ago so that we can eat hot soup without burning our fingers.'),
        fun: B('Die Hippo-roller is in 1991 in Suid-Afrika uitgevind. Dit dra tot 90 liter water, terwyl ’n emmer op die kop ongeveer 20 liter dra.', 'The Hippo Roller was invented in South Africa in 1991. It carries up to 90 litres of water, while a bucket on the head carries about 20 litres.'),
      },
      {
        title: B('Die vyf stappe van die ontwerpproses', 'The five steps of the design process'),
        pic: 'puzzle-piece',
        text: B(
          'Ontwerpers werk in vyf stappe: ondersoek, ontwerp, maak, evalueer en kommunikeer.\n\nEers ondersoek jy die probleem. Dan ontwerp jy ’n oplossing. Dan maak jy dit. Dan evalueer jy: werk dit goed? Laastens kommunikeer jy: jy wys en verduidelik jou oplossing aan ander.\n\nDit is ’n lus: as die evaluering swakpunte wys, gaan jy terug en verbeter.',
          'Designers work in five steps: investigate, design, make, evaluate and communicate.\n\nFirst you investigate the problem. Then you design a solution. Then you make it. Then you evaluate: does it work well? Last you communicate: you show and explain your solution to others.\n\nIt is a loop: if evaluating shows weak points, you go back and improve.'),
        diagram: {
          svg: loopSvg,
          parts: [
            { id: 'inv', x: 200, y: 52, name: B('Ondersoek', 'Investigate'), info: B('Vind uit wat die probleem is, wie dit het en wat nodig is.', 'Find out what the problem is, who has it and what is needed.') },
            { id: 'des', x: 322, y: 132, name: B('Ontwerp', 'Design'), info: B('Teken idees, kies die beste een en beplan watter materiale jy sal gebruik.', 'Draw ideas, choose the best one and plan which materials you will use.') },
            { id: 'mak', x: 276, y: 247, name: B('Maak', 'Make'), info: B('Bou jou oplossing, dikwels eers ’n toetsmodel (prototipe).', 'Build your solution, often a test model (prototype) first.') },
            { id: 'eva', x: 124, y: 247, name: B('Evalueer', 'Evaluate'), info: B('Toets en besluit of dit die probleem werklik oplos.', 'Test it and decide whether it really solves the problem.') },
            { id: 'kom', x: 78, y: 132, name: B('Kommunikeer', 'Communicate'), info: B('Wys en verduidelik jou oplossing aan ander mense.', 'Show and explain your solution to other people.') },
          ],
        },
      },
      {
        title: B('Ondersoek en ontwerp', 'Investigate and design'),
        pic: 'magnifying-glass-tilted-left',
        text: B(
          'Ondersoek begin by die mense wat die probleem het. Vra hulle, kyk hoe hulle dit nou doen en lees daaroor.\n\nDan skryf jy ’n opdrag (brief): ’n kort beskrywing van die probleem en wat jou oplossing moet doen. Spesifikasies is eise wat jy kan nagaan, soos "moet 4 uur lank koud bly". Beperkings is grense, soos net R50 en twee weke.\n\nDaarna teken jy skets-idees. ’n Skets kos amper niks en jy kan foute regmaak voordat jy materiale mors.',
          'Investigating starts with the people who have the problem. Ask them, watch how they do it now and read about it.\n\nThen you write a brief: a short description of the problem and what your solution must do. Specifications are requirements you can check, like "must stay cold for 4 hours". Constraints are limits, like only R50 and two weeks.\n\nNext you draw sketch ideas. A sketch costs almost nothing and you can fix mistakes before wasting materials.'),
      },
      {
        title: B('Maak en evalueer', 'Make and evaluate'),
        pic: 'straight-ruler',
        text: B(
          'Wanneer jy maak, bou jy dikwels eers ’n prototipe: ’n eerste toetsmodel. As dit breek, het jy net ’n bietjie materiaal verloor.\n\nBy evalueer toets jy die prototipe. ’n Regverdige toets verander net een ding op ’n slag en hou alles anders dieselfde. Dan kan jy sien watter verandering die verskil gemaak het. Herhaal die toets verskeie kere sodat toeval nie jou antwoord bepaal nie.\n\nVergelyk dan die resultaat met die spesifikasies in jou opdrag.',
          'When you make, you often build a prototype first: a first test model. If it breaks, you have lost only a little material.\n\nWhen you evaluate, you test the prototype. A fair test changes only one thing at a time and keeps everything else the same. Then you can see which change made the difference. Repeat the test several times so that chance does not decide your answer.\n\nThen compare the result with the specifications in your brief.'),
      },
      {
        title: B('Kommunikeer en die gevolge van tegnologie', 'Communicate, and the effects of technology'),
        pic: 'speech-balloon',
        text: B(
          'Selfs ’n goeie oplossing help niemand as niemand daarvan weet nie. Daarom kommunikeer ontwerpers: hulle gebruik tekeninge, modelle, praatjies en handleidings.\n\nTegnologie het ook gevolge. Plastieksakke is goedkoop en sterk, maar hulle bly honderde jare lank in die natuur en benadeel diere. ’n Goeie ontwerper dink dus ook aan die gevolge vir mense en die omgewing.',
          'Even a good solution helps nobody if nobody knows about it. That is why designers communicate: they use drawings, models, talks and instructions.\n\nTechnology also has effects. Plastic bags are cheap and strong, but they stay in nature for hundreds of years and harm animals. A good designer therefore also thinks about the effects on people and the environment.'),
        fun: B('Die Kreepy Krauly-swembadskoonmaker is in Suid-Afrika uitgevind en word wêreldwyd gebruik.', 'The Kreepy Krauly pool cleaner was invented in South Africa and is used all over the world.'),
      },
    ],
    asks: [
      A(1, ['Wat is tegnologie?', 'What is technology?'], ['Die gebruik van kennis en gereedskap om ’n probleem op te los', 'Using knowledge and tools to solve a problem'], [['Net rekenaars en selfone', 'Only computers and cellphones'], ['Net dinge wat elektrisiteit gebruik', 'Only things that use electricity'], ['Net dinge wat in fabrieke gemaak word', 'Only things made in factories']], ['Tegnologie is enige oplossing wat mense met kennis en gereedskap maak, ook ’n lepel of ’n potlood.', 'Technology is any solution people make with knowledge and tools, even a spoon or a pencil.']),
      A(1, ['Wat is die eerste stap van die ontwerpproses?', 'What is the first step of the design process?'], ['Ondersoek', 'Investigate'], [['Maak', 'Make'], ['Evalueer', 'Evaluate'], ['Kommunikeer', 'Communicate']], ['Jy moet eers die probleem verstaan voordat jy ’n oplossing kan ontwerp.', 'You must first understand the problem before you can design a solution.']),
      A(1, ['By watter stap toets jy of jou oplossing goed werk?', 'At which step do you test whether your solution works well?'], ['Evalueer', 'Evaluate'], [['Ondersoek', 'Investigate'], ['Ontwerp', 'Design'], ['Maak', 'Make']], ['Evalueer beteken toets en beoordeel hoe goed die oplossing is.', 'Evaluate means to test and judge how good the solution is.']),
      A(1, ['Wat is ’n prototipe?', 'What is a prototype?'], ['’n Eerste toetsmodel van ’n oplossing', 'A first test model of a solution'], [['Die finale produk wat in winkels verkoop word', 'The final product sold in shops'], ['Net ’n tekening van die idee', 'Only a drawing of the idea'], ['Die lys materiale wat nodig is', 'The list of materials that is needed']], ['’n Prototipe word gemaak om te toets en te verbeter voor die finale een gebou word.', 'A prototype is made to test and improve before the final one is built.']),

      A(2, ['Is ’n lepel tegnologie?', 'Is a spoon technology?'], ['Ja, dit is ’n eenvoudige hulpmiddel wat gemaak is om ’n probleem op te los', 'Yes, it is a simple tool made to solve a problem'], [['Nee, net moderne masjiene is tegnologie', 'No, only modern machines are technology'], ['Nee, dit is tegnologie net as dit uit metaal gemaak is', 'No, it is technology only if it is made of metal'], ['Nee, ’n lepel kom in die natuur voor', 'No, a spoon occurs in nature']], ['Alles wat mense gemaak het om ’n probleem op te los, is tegnologie, ook eenvoudige dinge.', 'Everything people made to solve a problem is technology, including simple things.']),
      A(2, ['Wat is ’n opdrag (brief)?', 'What is a brief?'], ['’n Kort beskrywing van die probleem en wat die oplossing moet doen', 'A short description of the problem and what the solution must do'], [['Die finale tekening van die produk', 'The final drawing of the product'], ['’n Verslag oor hoe goed die produk werk', 'A report on how well the product works'], ['Die instruksies om dit te gebruik', 'The instructions for using it']], ['Die opdrag lei die ontwerper: dit sê waarvoor die oplossing is.', 'The brief guides the designer: it says what the solution is for.']),
      A(2, ['Hoekom teken jy ’n skets voordat jy bou?', 'Why do you draw a sketch before you build?'], ['Jy kan idees goedkoop probeer en foute regmaak voordat jy materiale mors', 'You can try ideas cheaply and fix mistakes before wasting materials'], [['Dit maak die produk sterker', 'It makes the product stronger'], ['Onderwysers gee punte net vir tekeninge', 'Teachers give marks only for drawings'], ['Jy hoef dan nie te toets nie', 'Then you do not need to test']], ['’n Skets is vinnig en goedkoop; ’n fout in materiaal kos tyd en geld.', 'A sketch is quick and cheap; a mistake in material costs time and money.']),
      A(2, ['Wat is ’n regverdige toets?', 'What is a fair test?'], ['Een waar net een ding verander word en die res dieselfde bly', 'One where only one thing is changed and the rest stays the same'], [['Een waar alles op dieselfde tyd verander word', 'One where everything is changed at the same time'], ['Een wat net een keer gedoen word', 'One that is done only once'], ['Een waar jy die beste materiaal kies', 'One where you pick the best material']], ['As net een ding verander, weet jy dat dit die rede vir die verskil is.', 'If only one thing changes, you know it is the reason for the difference.']),
      A(2, ['Watter probleem los die Hippo-roller op?', 'Which problem does the Hippo Roller solve?'], ['Dit is moeilik om baie water ver te dra', 'It is hard to carry a lot of water far'], [['Water is te warm om te drink', 'Water is too hot to drink'], ['Daar is te veel reën', 'There is too much rain'], ['Krane lek', 'Taps leak']], ['Die vat rol oor die grond, so jy kan ongeveer 90 liter dra in plaas van 20.', 'The drum rolls over the ground, so you can carry about 90 litres instead of 20.'], 'droplet'),
      A(2, ['Watter een is deel van "kommunikeer"?', 'Which one is part of "communicate"?'], ['Jou ontwerp aan die klas wys en verduidelik hoe dit werk', 'Showing your design to the class and explaining how it works'], [['Die materiale koop', 'Buying the materials'], ['Die probleem by mense navraag doen', 'Asking people about the problem'], ['Die model toets met ’n gewig', 'Testing the model with a weight']], ['Kommunikeer is om jou oplossing met ander te deel.', 'Communicating is sharing your solution with others.']),

      A(3, ['’n Ontwerper moet ’n tuisbrood-houer maak. Watter een is ’n spesifikasie?', 'A designer must make a lunchbox. Which one is a specification?'], ['Dit moet kos vir 4 uur koud hou', 'It must keep food cold for 4 hours'], [['Dit moet pragtig wees', 'It must be beautiful'], ['Dit moet die beste in die wêreld wees', 'It must be the best in the world'], ['Dit moet almal gelukkig maak', 'It must make everyone happy']], ['’n Spesifikasie is ’n eis wat jy kan nagaan, soos ’n tyd of ’n grootte.', 'A specification is a requirement you can check, like a time or a size.']),
      A(3, ['Watter een is ’n beperking?', 'Which one is a constraint?'], ['Die skool gee jou net R50 en twee weke', 'The school gives you only R50 and two weeks'], [['Die produk moet sterk wees', 'The product must be strong'], ['Jy hou van blou', 'You like blue'], ['Jy het ’n skets gemaak', 'You have made a sketch']], ['’n Beperking is ’n grens op geld, tyd of materiale.', 'A constraint is a limit on money, time or materials.']),
      A(3, ['Jou brug breek tydens die toets. Wat is die beste volgende stap?', 'Your bridge breaks during the test. What is the best next step?'], ['Vind die swak deel uit en verbeter die ontwerp', 'Find out the weak part and improve the design'], [['Sê dit werk en kommunikeer dit', 'Say it works and communicate it'], ['Gooi alles weg en gee op', 'Throw everything away and give up'], ['Toets dit nie weer nie', 'Do not test it again']], ['Evaluering wys wat reggemaak moet word; dan gaan jy terug en verbeter.', 'Evaluating shows what needs fixing; then you go back and improve.']),
      A(3, ['Hoekom word die ontwerpproses ’n lus genoem?', 'Why is the design process called a loop?'], ['Na evaluering kan jy terug gaan om te verbeter', 'After evaluating you can go back to improve'], [['Dit het geen einde nie en niemand voltooi dit nie', 'It has no end and nobody finishes it'], ['Dit moet altyd presies vyf keer herhaal word', 'It must always be repeated exactly five times'], ['Die stappe is in ’n sirkel gedruk', 'The steps are printed in a circle']], ['Dikwels lei evaluering tot verbeteringe, wat weer nuwe toetse vereis.', 'Evaluating often leads to improvements, which need new tests again.']),
      A(3, ['Twee leerders toets papiervliegtuie. Een verander die vlerkvorm, die papier en die vou. Hoekom is dit nie regverdig nie?', 'Two learners test paper planes. One changes the wing shape, the paper and the fold. Why is this not fair?'], ['Hy het meer as een ding verander, so hy weet nie wat die verskil gemaak het nie', 'He changed more than one thing, so he does not know what made the difference'], [['Papiervliegtuie kan nie getoets word nie', 'Paper planes cannot be tested'], ['Hy moes net swaar papier gebruik het', 'He should only have used heavy paper'], ['Vlerke maak nie saak nie', 'Wings do not matter']], ['Net een verandering op ’n slag wys watter een die verskil maak.', 'Only one change at a time shows which one makes the difference.']),
      A(3, ['’n Skooltas vir Graad 1 en een vir Graad 7: watter spesifikasie sal die meeste verskil?', 'A school bag for Grade 1 and one for Grade 7: which specification will differ most?'], ['Grootte en gewig wat dit moet dra', 'The size and the weight it must carry'], [['Dat dit toe moet kan gaan', 'That it must be able to close'], ['Dat dit ’n rits of band het', 'That it has a zip or strap'], ['Dat dit ’n tas is', 'That it is a bag']], ['Die gebruiker bepaal die spesifikasies: jonger kinders dra minder en het kleiner rûe.', 'The user decides the specifications: younger children carry less and have smaller backs.']),

      A(4, ['Plastiek sakke is goedkoop en sterk, maar dit hou honderde jare. Wat wys dit?', 'Plastic bags are cheap and strong, but last hundreds of years. What does this show?'], ['Tegnologie kan goeie én slegte gevolge hê', 'Technology can have good and bad effects'], [['Plastiek is nie tegnologie nie', 'Plastic is not technology'], ['Sterk materiale is altyd sleg', 'Strong materials are always bad'], ['Goedkoop produkte werk nooit', 'Cheap products never work']], ['Dieselfde eienskap (hou lank) is nuttig vir die gebruiker en skadelik vir die omgewing.', 'The same property (lasting long) is useful for the user and harmful for the environment.']),
      A(4, ['’n Gesin het 180 liter water nodig. Hulle gebruik emmers van 20 liter of ’n Hippo-roller van 90 liter. Hoeveel meer ritte met emmers?', 'A family needs 180 litres of water. They use 20-litre buckets or a 90-litre Hippo Roller. How many more trips with buckets?'], ['7 meer', '7 more'], [['2 meer', '2 more'], ['9 meer', '9 more'], ['11 meer', '11 more']], ['Emmers: 180 ÷ 20 = 9 ritte. Roller: 180 ÷ 90 = 2 ritte. 9 − 2 = 7.', 'Buckets: 180 ÷ 20 = 9 trips. Roller: 180 ÷ 90 = 2 trips. 9 − 2 = 7.']),
      A(4, ['Watter volgorde van die ontwerpproses is reg?', 'Which order of the design process is right?'], ['Ondersoek, ontwerp, maak, evalueer, kommunikeer', 'Investigate, design, make, evaluate, communicate'], [['Ontwerp, ondersoek, maak, kommunikeer, evalueer', 'Design, investigate, make, communicate, evaluate'], ['Maak, ondersoek, ontwerp, evalueer, kommunikeer', 'Make, investigate, design, evaluate, communicate'], ['Evalueer, ontwerp, ondersoek, maak, kommunikeer', 'Evaluate, design, investigate, make, communicate']], ['Jy verstaan eers die probleem, beplan, bou, toets en deel dan.', 'You first understand the problem, plan, build, test and then share.']),
      A(4, ['Wat is die beste voorbeeld van evalueer?', 'What is the best example of evaluating?'], ['Die toetsresultate met die spesifikasies in die opdrag vergelyk', 'Comparing the test results with the specifications in the brief'], [['Meer materiale koop', 'Buying more material'], ['Die model mooi verf', 'Painting the model nicely'], ['’n Tweede skets teken', 'Drawing a second sketch']], ['Evalueer beteken om te kyk of die produk doen wat die opdrag gevra het.', 'Evaluating means checking whether the product does what the brief asked.']),
      A(4, ['’n Skool bou ’n rolstoelwa-oprit. Watter ondersoek help die meeste?', 'A school builds a wheelchair ramp. Which investigation helps most?'], ['Rolstoelgebruikers vra wat vir hulle moeilik is', 'Asking wheelchair users what is difficult for them'], [['Die kleur van die skool se dak meet', 'Measuring the colour of the school roof'], ['Tel hoeveel leerders skoene dra', 'Counting how many learners wear shoes'], ['Die oprit voor jy dink verf', 'Paint the ramp before thinking']], ['Ondersoek begin by die mense wat die probleem het.', 'Investigating starts with the people who have the problem.']),

      A(5, ['Span A toets een brug een keer. Span B toets drie dieselfde brûe elk vyf keer. Wie se resultaat is meer betroubaar?', 'Team A tests one bridge once. Team B tests three identical bridges five times each. Whose result is more reliable?'], ['Span B, omdat herhaalde toetse wys of die resultaat toeval was', 'Team B, because repeated tests show whether the result was chance'], [['Span A, omdat een toets genoeg is', 'Team A, because one test is enough'], ['Albei ewe betroubaar', 'Both equally reliable'], ['Span A, omdat een brug sterker is as drie', 'Team A, because one bridge is stronger than three']], ['Een toets kan toevallig goed of sleg uitval; baie toetse gee ’n eerliker prentjie.', 'One test can turn out well or badly by chance; many tests give a fairer picture.']),
      A(5, ['Hoekom moet ’n ontwerper kommunikeer al werk die produk reeds?', 'Why must a designer communicate even if the product already works?'], ['Sonder dat ander dit verstaan en gebruik, los dit niemand se probleem op nie', 'Unless others understand and use it, it solves nobody’s problem'], [['Dit is net ’n reël sonder rede', 'It is just a rule without a reason'], ['Om die probleem weer te ondersoek', 'To investigate the problem again'], ['Omdat produkte altyd breek', 'Because products always break']], ['’n Oplossing help eers wanneer mense daarvan weet en dit kan gebruik.', 'A solution helps only when people know about it and can use it.']),
      A(5, ['"My ontwerp is perfek, ek hoef nie te evalueer nie." Hoekom is dit onverstandig?', '"My design is perfect, I do not need to evaluate." Why is this unwise?'], ['Toetse en gebruikers wys dikwels probleme waaraan die ontwerper nie gedink het nie', 'Tests and users often show problems the designer did not think of'], [['Evaluering maak ontwerpe duurder', 'Evaluating makes designs more expensive'], ['Perfekte ontwerpe bestaan en hoef nie getoets te word nie', 'Perfect designs exist and need no testing'], ['Net onderwysers mag evalueer', 'Only teachers may evaluate']], ['Selfs ervare ontwerpers mis dinge; toetse maak dit sigbaar.', 'Even experienced designers miss things; tests make them visible.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-structures',
    title: B('Strukture: vorms wat sterk maak', 'Structures: shapes that make things strong'),
    blurb: B('Waarom is ’n driehoek sterker as ’n vierkant?', 'Why is a triangle stronger than a square?'),
    pic: 'bridge-at-night',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Wat is ’n struktuur?', 'What is a structure?'),
        pic: 'building-construction',
        text: B(
          '’n Struktuur is iets wat ’n vorm hou en ’n gewig (las) kan dra. ’n Brug, ’n huis, ’n stoel en selfs ’n spinnerak is strukture.\n\nSommige strukture kom in die natuur voor, soos ’n voëlnes of ’n termietheuwel. Ander is deur mense gemaak.\n\n’n Goeie struktuur moet sterk wees (nie breek nie) en stabiel wees (nie omval nie).',
          'A structure is something that keeps its shape and can carry a weight (a load). A bridge, a house, a chair and even a spider’s web are structures.\n\nSome structures occur in nature, like a bird’s nest or a termite mound. Others are made by people.\n\nA good structure must be strong (not break) and stable (not fall over).'),
      },
      {
        title: B('Kragte: trek en druk', 'Forces: pulling and pushing'),
        pic: 'level-slider',
        text: B(
          'Twee hoofkragte werk op strukture. Spanning is ’n trekkrag wat iets probeer rek, soos ’n tou in ’n tou-trekkery. Kompressie is ’n drukkrag wat iets probeer inmekaar druk, soos jy op ’n koeldrankblikkie staan.\n\nWanneer ’n balk ’n las dra, buig dit. Die bokant word saamgedruk (kompressie) en die onderkant word uitgerek (spanning).',
          'Two main forces act on structures. Tension is a pulling force that tries to stretch something, like a rope in tug-of-war. Compression is a pushing force that tries to squash something together, like when you stand on a cool drink can.\n\nWhen a beam carries a load, it bends. The top is squashed (compression) and the bottom is stretched (tension).'),
        diagram: {
          svg: beamSvg,
          parts: [
            { id: 'load', x: 200, y: 124, name: B('Las', 'Load'), info: B('Die gewig wat die balk moet dra.', 'The weight the beam must carry.') },
            { id: 'comp', x: 125, y: 150, name: B('Kompressie bo', 'Compression on top'), info: B('Die bokant van die balk word saamgedruk.', 'The top of the beam is squashed together.') },
            { id: 'tens', x: 200, y: 172, name: B('Spanning onder', 'Tension underneath'), info: B('Die onderkant van die balk word uitgerek.', 'The bottom of the beam is stretched.') },
            { id: 'sup', x: 60, y: 190, name: B('Steunpunt', 'Support'), info: B('Die einde van die balk rus hier en gee die las deur aan die grond.', 'The end of the beam rests here and passes the load on to the ground.') },
          ],
        },
      },
      {
        title: B('Sterk vorms: die driehoek', 'Strong shapes: the triangle'),
        pic: 'triangular-ruler',
        text: B(
          'As jy teen die bokant van ’n vierkantige raam druk, skeef dit maklik, want die hoeke kan beweeg. ’n Driehoek kan nie skeef raak sonder dat ’n sy langer of korter word nie, so dit is styf.\n\nDaarom sit ingenieurs ’n skuins stut (diagonaal) in vierkantige rame. Dit verdeel die vierkant in twee driehoeke. Kraanarms, kragmaste en brûe gebruik rye driehoeke: ’n vakwerk.\n\nBuise is ook sterk: ’n dun papierstrooi buig, maar dieselfde papier in ’n buis dra baie meer.',
          'If you push on the top of a square frame, it leans over easily, because the corners can move. A triangle cannot lean without one side getting longer or shorter, so it is rigid.\n\nThat is why engineers add a slanting brace (a diagonal) to square frames. It splits the square into two triangles. Crane arms, power pylons and bridges use rows of triangles: a truss.\n\nTubes are strong too: a thin strip of paper bends, but the same paper rolled into a tube carries much more.'),
        diagram: {
          svg: braceSvg,
          parts: [
            { id: 'lean', x: 95, y: 185, name: B('Skeefgedrukte raam', 'Pushed-over frame'), info: B('Sonder stut verander die vierkant in ’n skewe vorm.', 'Without a brace the square changes into a leaning shape.') },
            { id: 'joint', x: 130, y: 235, name: B('Skarnier', 'Joint'), info: B('Die hoeke kan draai, daarom is ’n vierkant swak.', 'The corners can turn, which is why a square is weak.') },
            { id: 'brace', x: 300, y: 185, name: B('Skuins stut', 'Diagonal brace'), info: B('Die stut maak twee driehoeke en hou die raam reghoekig.', 'The brace makes two triangles and keeps the frame square.') },
            { id: 'tri', x: 328, y: 213, name: B('Driehoek', 'Triangle'), info: B('Die stewigste raamvorm: die hoeke kan nie verander sonder dat die sye verander nie.', 'The most rigid frame shape: the angles cannot change unless the sides change.') },
          ],
        },
      },
      {
        title: B('Soorte brûe', 'Types of bridges'),
        pic: 'bridge-at-night',
        text: B(
          'Daar is vier hoofsoorte brûe. ’n Balkbrug is ’n plank oor ’n gaping: die balk buig, dus gebruik dit kompressie bo en spanning onder.\n\n’n Boogbrug stuur die las deur die kromme boog af na die voetstukke; die boog is in kompressie en druk na buite. Die Bloukransbrug op die Tuinroete is ’n betonboogbrug, ongeveer 216 meter bo die rivier.\n\nBy ’n hangbrug hang die dek aan kabels in spanning. ’n Kabelskraagbrug trek die dek reguit aan kabels van ’n toring af, soos die Nelson Mandela-brug in Johannesburg.',
          'There are four main types of bridge. A beam bridge is a plank over a gap: the beam bends, so it uses compression on top and tension underneath.\n\nAn arch bridge sends the load along the curved arch down to the foundations; the arch is in compression and pushes outwards. The Bloukrans Bridge on the Garden Route is a concrete arch bridge, about 216 metres above the river.\n\nIn a suspension bridge the deck hangs from cables in tension. A cable-stayed bridge pulls the deck straight from a tower with cables, like the Nelson Mandela Bridge in Johannesburg.'),
        fun: B('Van die Bloukransbrug af word die hoogste kommersiële bungeesprong ter wêreld gedoen.', 'The highest commercial bungee jump in the world is done from the Bloukrans Bridge.'),
      },
      {
        title: B('Stabiliteit en fondamente', 'Stability and foundations'),
        pic: 'brick',
        text: B(
          'Selfs ’n sterk struktuur kan omval as dit nie stabiel is nie. Wye basis en lae swaartepunt maak ’n struktuur stabiel. ’n Kort, wye bakkie is moeiliker om om te stoot as ’n hoë, smal een.\n\nDie fondament is die deel wat die struktuur in die grond vasmaak en die gewig oor ’n groot oppervlak versprei. Sagte grond, soos sand of klei, vra groter fondamente. Daarom bou ingenieurs eers ’n sterk fondament voordat hulle bo bou.',
          'Even a strong structure can fall over if it is not stable. A wide base and a low centre of gravity make a structure stable. A short, wide bakkie is harder to tip over than a tall, narrow one.\n\nThe foundation is the part that fixes the structure in the ground and spreads the weight over a large area. Soft ground, like sand or clay, needs bigger foundations. That is why engineers build a strong foundation first before building upwards.'),
      },
    ],
    asks: [
      A(1, ['Wat is ’n struktuur?', 'What is a structure?'], ['Iets wat sy vorm hou en ’n las kan dra', 'Something that keeps its shape and can carry a load'], [['Iets wat altyd beweeg', 'Something that always moves'], ['Net ’n groot gebou', 'Only a large building'], ['Iets wat net deur mense gemaak word', 'Something made only by people']], ['’n Struktuur kan klein of groot wees, gemaak of natuurlik, soos ’n nes.', 'A structure can be small or large, made or natural, like a nest.']),
      A(1, ['Hoe word ’n trekkrag wat iets probeer rek genoem?', 'What is a pulling force that tries to stretch something called?'], ['Spanning', 'Tension'], [['Kompressie', 'Compression'], ['Swaartekrag', 'Gravity'], ['Wrywing', 'Friction']], ['Spanning trek; kompressie druk.', 'Tension pulls; compression pushes.']),
      A(1, ['Watter vorm is stewig en kan nie skeef raak nie?', 'Which shape is rigid and cannot lean over?'], ['Die driehoek', 'The triangle'], [['Die vierkant', 'The square'], ['Die reghoek sonder stut', 'The rectangle without a brace'], ['Die vyfhoek met skarniere', 'The pentagon with hinges']], ['’n Driehoek se hoeke kan nie verander sonder dat die sye verander nie.', 'A triangle’s angles cannot change unless its sides change.']),
      A(1, ['Watter soort brug is ’n plank oor ’n gaping?', 'Which type of bridge is a plank over a gap?'], ['Balkbrug', 'Beam bridge'], [['Boogbrug', 'Arch bridge'], ['Hangbrug', 'Suspension bridge'], ['Kabelskraagbrug', 'Cable-stayed bridge']], ['Die balkbrug is die eenvoudigste: ’n balk wat tussen twee steunpunte rus.', 'The beam bridge is the simplest: a beam resting between two supports.']),

      A(2, ['Jy staan op ’n leë koeldrankblikkie en dit word plat. Watter krag was dit?', 'You stand on an empty cool drink can and it flattens. Which force was it?'], ['Kompressie', 'Compression'], [['Spanning', 'Tension'], ['Magnetisme', 'Magnetism'], ['Elektrisiteit', 'Electricity']], ['Jou gewig druk die blikkie saam: dit is kompressie.', 'Your weight squashes the can together: that is compression.']),
      A(2, ['Wat gebeur met die onderkant van ’n balk wat ’n las dra?', 'What happens to the underside of a beam that carries a load?'], ['Dit word uitgerek (spanning)', 'It is stretched (tension)'], [['Dit word saamgedruk (kompressie)', 'It is squashed (compression)'], ['Dit gebeur niks', 'Nothing happens'], ['Dit word warm', 'It becomes warm']], ['Wanneer die balk buig, rek die onderkant en druk die bokant saam.', 'When the beam bends, the bottom stretches and the top squashes.']),
      A(2, ['Hoekom sit mense ’n skuins stut in ’n vierkantige raam?', 'Why do people put a slanting brace in a square frame?'], ['Dit verdeel die vierkant in driehoeke, so dit bly reghoekig', 'It divides the square into triangles, so it stays square'], [['Dit maak die raam ligter', 'It makes the frame lighter'], ['Dit lyk mooier', 'It looks nicer'], ['Dit maak die hoeke vyf-keer groter', 'It makes the corners five times larger']], ['Driehoeke is styf; die stut verhoed dat die vierkant skeef gedruk word.', 'Triangles are rigid; the brace stops the square from being pushed over.']),
      A(2, ['Watter brug het kabels in spanning wat die dek ondersteun van bo af?', 'Which bridge has cables in tension holding up the deck from above?'], ['Hangbrug', 'Suspension bridge'], [['Balkbrug', 'Beam bridge'], ['Boogbrug van klip', 'Stone arch bridge'], ['Ryklip-brug sonder kabels', 'Stepping-stone bridge without cables']], ['By ’n hangbrug hang die dek aan kabels en die kabels trek.', 'In a suspension bridge the deck hangs from cables and the cables pull.']),
      A(2, ['Waarvan is die Bloukransbrug?', 'What type of bridge is the Bloukrans Bridge?'], ['’n Betonboogbrug', 'A concrete arch bridge'], [['’n Hangbrug', 'A suspension bridge'], ['’n Houtbalkbrug', 'A wooden beam bridge'], ['’n Dryfbrug', 'A floating bridge']], ['Die bou is ’n boog van beton wat die las na die voetstukke stuur.', 'The structure is a concrete arch that sends the load to the foundations.']),
      A(2, ['Watter van hierdie maak ’n struktuur meer stabiel?', 'Which of these makes a structure more stable?'], ['’n Wyer basis', 'A wider base'], [['’n Hoër swaartepunt', 'A higher centre of gravity'], ['’n Smaller basis', 'A narrower base'], ['Meer gewig bo-op', 'More weight on top']], ['’n Wye basis hou die struktuur regop selfs wanneer dit effens kantel.', 'A wide base keeps the structure upright even when it tilts a little.']),

      A(3, ['Waarom is ’n boogbrug se voetstukke so belangrik?', 'Why are the foundations of an arch bridge so important?'], ['Die boog druk na buite en die voetstukke moet dit keer', 'The arch pushes outwards and the foundations must resist it'], [['Dit maak die brug mooi', 'They make the bridge pretty'], ['Die boog hang daaraan', 'The arch hangs from them'], ['Dit hou die brug koud', 'They keep the bridge cool']], ['Die kompressie in die boog dryf die voetstukke na buite; hulle moet sterk genoeg wees.', 'The compression in the arch pushes the foundations outwards; they must be strong enough.']),
      A(3, ['’n Papierstrook buig maklik, maar dieselfde papier in ’n buis gerol dra baie meer. Hoekom?', 'A paper strip bends easily, but the same paper rolled into a tube carries much more. Why?'], ['Die buisvorm versprei die las en verhoed dat dit buig', 'The tube shape spreads the load and stops it bending'], [['Rol maak die papier dikker', 'Rolling makes the paper thicker'], ['Papier word sterk as dit warm word', 'Paper becomes strong when warm'], ['Daar is meer papier in ’n buis', 'There is more paper in a tube']], ['Dit is dieselfde papier, maar die vorm maak die verskil.', 'It is the same paper, but the shape makes the difference.']),
      A(3, ['Watter twee strukture gebruik driehoeke om sterk te wees?', 'Which two structures use triangles to be strong?'], ['’n Kraanarm en ’n kragmas', 'A crane arm and a power pylon'], [['’n Koeldrankblikkie en ’n bord', 'A cool drink can and a plate'], ['’n Sakkie en ’n kombers', 'A bag and a blanket'], ['’n Hand en ’n voet', 'A hand and a foot']], ['Rye driehoeke (vakwerk) maak ligte maar sterk rame.', 'Rows of triangles (a truss) make light but strong frames.']),
      A(3, ['’n Bakkie met ’n hoë las bo-op is meer geneig om om te val as met die las laag. Hoekom?', 'A bakkie with a high load on top is more likely to tip over than with the load low. Why?'], ['Die swaartepunt is hoër', 'The centre of gravity is higher'], [['Die las is groter', 'The load is bigger'], ['Die bakkie het minder wiele', 'The bakkie has fewer wheels'], ['Hoë dinge word swaarder', 'High things become heavier']], ['Hoe hoër die swaartepunt, hoe vinniger kantel die struktuur buite sy basis.', 'The higher the centre of gravity, the sooner the structure tips beyond its base.']),
      A(3, ['Wat doen ’n fondament?', 'What does a foundation do?'], ['Maak die struktuur in die grond vas en versprei die gewig', 'Fixes the structure in the ground and spreads the weight'], [['Maak die muur mooi', 'Makes the wall look nice'], ['Hou reën uit', 'Keeps rain out'], ['Maak die dak ligter', 'Makes the roof lighter']], ['Die fondament dra die hele gewig en gee dit aan die grond.', 'The foundation carries the whole weight and passes it to the ground.']),
      A(3, ['By ’n hangbrug is die kabels in:', 'In a suspension bridge the cables are in:'], ['Spanning', 'Tension'], [['Kompressie', 'Compression'], ['Albei op dieselfde oomblik', 'Both at the same moment'], ['Geen krag nie', 'No force at all']], ['Kabels kan net trek, so hulle dra die las deur spanning.', 'Cables can only pull, so they carry the load through tension.']),

      A(4, ['’n Boom se stam is ’n buis. Watter twee kragte werk wanneer wind ’n boom buig?', 'A tree trunk is a tube. Which two forces act when wind bends a tree?'], ['Spanning aan die kant wat uitrek en kompressie aan die ander kant', 'Tension on the stretching side and compression on the other'], [['Net spanning', 'Only tension'], ['Net kompressie', 'Only compression'], ['Geen kragte nie, want bome is lewend', 'No forces, because trees are alive']], ['Dit is dieselfde as ’n balk: een kant rek, die ander druk saam.', 'It is the same as a beam: one side stretches, the other squashes.']),
      A(4, ['Twee reghoekige rame is van dieselfde stokkies gemaak. Een het ’n skuins stut. Jy druk albei sywaarts. Wat sal gebeur?', 'Two rectangular frames are made of the same sticks. One has a diagonal brace. You push both sideways. What will happen?'], ['Die een sonder stut skeef, die een met stut bly vas', 'The one without a brace leans; the braced one stays firm'], [['Albei skeef ewe veel', 'Both lean equally'], ['Net die een met die stut skeef', 'Only the braced one leans'], ['Albei bly vas', 'Both stay firm']], ['Die stut maak driehoeke, en driehoeke kan nie vervorm nie.', 'The brace makes triangles, and triangles cannot change shape.']),
      A(4, ['’n Brug oor ’n 20 m-gaping word ’n balkbrug met net een groot houtbalk. Wat is die probleem as die balk te lank en te dun is?', 'A bridge over a 20 m gap is a single large wooden beam. What is the problem if the beam is too long and thin?'], ['Dit buig te veel en kan breek', 'It bends too much and may break'], [['Dit word te lig om te sien', 'It becomes too light to see'], ['Dit begin trek in plaas van druk', 'It starts pulling instead of pushing'], ['Hout kan nie gebruik word nie', 'Wood cannot be used']], ['Hoe langer en dunner die balk, hoe meer buig dit onder ’n las.', 'The longer and thinner the beam, the more it bends under a load.']),
      A(4, ['Op sagte sand moet ’n gebou se fondament:', 'On soft sand, a building’s foundation must be:'], ['Wyer wees om die gewig oor ’n groter area te versprei', 'Wider to spread the weight over a larger area'], [['Kleiner wees om minder te kos', 'Smaller to cost less'], ['Heeltemal weggelaat word', 'Left out completely'], ['Net aan die rand wees', 'Only at the edge']], ['’n Groter oppervlak beteken minder druk op elke vierkante meter sand.', 'A larger area means less pressure on every square metre of sand.']),
      A(4, ['Watter ontwerp is die stabielste?', 'Which design is the most stable?'], ['Laag en wyd, met swaar dele onder', 'Low and wide, with heavy parts at the bottom'], [['Hoog en smal, met swaar dele bo', 'Tall and narrow, with heavy parts on top'], ['Hoog en wyd, met ligte dele onder', 'Tall and wide, with light parts at the bottom'], ['Laag en smal, met swaar dele bo', 'Low and narrow, with heavy parts on top']], ['Wyd en laag hou die swaartepunt binne die basis.', 'Wide and low keeps the centre of gravity inside the base.']),

      A(5, ['’n Brugbalk het staalkabels onderaan en beton bo-aan. Hoekom pas dit?', 'A bridge beam has steel cables at the bottom and concrete on top. Why does this suit?'], ['Beton hanteer kompressie goed bo, en staal-kabels hanteer spanning goed onder', 'Concrete handles compression well on top, and steel cables handle tension well underneath'], [['Staal is swaar en moet bo wees', 'Steel is heavy and must be on top'], ['Beton kan nie druk hanteer nie', 'Concrete cannot handle pushing'], ['Dit is net vir die kleur', 'It is only for the colour']], ['Elke materiaal doen sy beste werk: beton teen drukkrag, staal teen trekkrag.', 'Each material does what it does best: concrete against pushing, steel against pulling.']),
      A(5, ['’n Driehoek met sye 3, 4 en 5 cm is styf. ’n Vierhoek met sye 4, 4, 4 en 4 cm is nie. Wat verduidelik dit?', 'A triangle with sides 3, 4 and 5 cm is rigid. A four-sided shape with sides 4, 4, 4 and 4 cm is not. What explains this?'], ['Die driehoek se sye bepaal sy hoeke volledig; die vierhoek se hoeke kan verander met dieselfde sye', 'The triangle’s sides completely decide its angles; the four-sided shape’s angles can change with the same sides'], [['Vierhoeke is te groot', 'Four-sided shapes are too big'], ['Driehoeke het meer materiaal', 'Triangles have more material'], ['Dit is toeval', 'It is chance']], ['Met drie vaste sye is daar net een moontlike driehoek; met vier sye is daar baie.', 'With three fixed sides there is only one possible triangle; with four sides there are many.']),
      A(5, ['In ’n hangbrug word die toringe in kompressie gedruk. Hoekom?', 'In a suspension bridge the towers are being squashed in compression. Why?'], ['Die kabels trek die toringe af onder die gewig van die dek', 'The cables pull down on the towers under the weight of the deck'], [['Die toringe trek die kabels', 'The towers pull the cables'], ['Die wind druk altyd reguit af', 'The wind always pushes straight down'], ['Die toringe het geen gewig nie', 'The towers carry no weight']], ['Die kabels dra die dek, maar gee die las deur aan die toringe, wat dit afdruk.', 'The cables carry the deck but pass the load to the towers, which carry it down.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-materials',
    title: B('Materiale en hul eienskappe', 'Materials and their properties'),
    blurb: B('Waarom is ’n pot van metaal en sy handvatsel van plastiek?', 'Why is a pot made of metal and its handle of plastic?'),
    pic: 'brick',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('Materiale rondom ons', 'Materials all around us'),
        pic: 'brick',
        text: B(
          'Alles wat ons maak, is van een of meer materiale gemaak. Natuurlike materiale kom uit plante, diere of die grond: hout, katoen, wol, klip en klei. Gemaakte materiale word in fabrieke gemaak: plastiek, glas, staal en papier.\n\nElke materiaal het eienskappe: dit is hoe die materiaal is en hoe dit optree. Jy kies ’n materiaal na gelang van die eienskappe wat jou produk nodig het.',
          'Everything we make is made of one or more materials. Natural materials come from plants, animals or the ground: wood, cotton, wool, stone and clay. Made materials are produced in factories: plastic, glass, steel and paper.\n\nEvery material has properties: this is what the material is like and how it behaves. You choose a material according to the properties your product needs.'),
      },
      {
        title: B('Sterkte, hardheid en buigbaarheid', 'Strength, hardness and flexibility'),
        pic: 'straight-ruler',
        text: B(
          'Sterk beteken dit kan ’n groot krag dra sonder om te breek, soos staal. Hard beteken dit kan nie maklik gekrap word nie, soos ’n diamant. Buigbaar (soepel) beteken dit kan buig en terugspring, soos rubber of ’n staalveer.\n\nBros beteken dit breek skielik as dit te hard getref word, soos glas. ’n Materiaal kan hard maar bros wees. Staal is sterk én taai: dit buig ’n bietjie voor dit breek.',
          'Strong means it can carry a large force without breaking, like steel. Hard means it cannot easily be scratched, like a diamond. Flexible means it can bend and spring back, like rubber or a steel spring.\n\nBrittle means it breaks suddenly if hit too hard, like glass. A material can be hard but brittle. Steel is strong and tough: it bends a little before it breaks.'),
        fun: B('Suid-Afrika het in Kimberley die wêreld se bekendste diamantmyn gehad. Diamant is die hardste natuurlike materiaal.', 'South Africa had the world’s best-known diamond mine in Kimberley. Diamond is the hardest natural material.'),
      },
      {
        title: B('Waterdig, absorberend en geleiers', 'Waterproof, absorbent and conductors'),
        pic: 'droplet',
        text: B(
          'Waterdig beteken water gaan nie deur nie, soos plastiek en rubber. Absorberend beteken dit suig water in, soos ’n spons of katoen.\n\n’n Geleier laat hitte of elektrisiteit maklik deur. Koper en aluminium is goeie geleiers; daarom is kabels van koper. ’n Isolator laat dit nie maklik deur nie: plastiek, rubber, hout en glas. Daarom is ’n kabel met plastiek bedek en is ’n pot se handvatsel van plastiek of hout.',
          'Waterproof means water does not go through, like plastic and rubber. Absorbent means it soaks up water, like a sponge or cotton.\n\nA conductor lets heat or electricity pass through easily. Copper and aluminium are good conductors; that is why cables are made of copper. An insulator does not let it through easily: plastic, rubber, wood and glass. That is why a cable is covered in plastic and a pot’s handle is made of plastic or wood.'),
      },
      {
        title: B('Hoe kies jy ’n materiaal?', 'How do you choose a material?'),
        pic: 'balance-scale',
        text: B(
          'Om ’n materiaal te kies, vra jy: watter eienskappe het my produk nodig? ’n Skoendak moet waterdig en buigbaar wees. ’n Fietsraam moet sterk en lig wees. ’n Oondhandskoen moet ’n isolator wees.\n\nJy vra ook: hoeveel kos dit, is dit maklik om te kry en wat gebeur met die omgewing? Plastiek, glas en blik kan herwin word. Hergebruik en herwinning spaar grondstowwe en energie.',
          'To choose a material, you ask: which properties does my product need? A shoe sole must be waterproof and flexible. A bicycle frame must be strong and light. An oven glove must be an insulator.\n\nYou also ask: how much does it cost, is it easy to get and what happens to the environment? Plastic, glass and tin can be recycled. Reusing and recycling saves raw materials and energy.'),
      },
      {
        title: B('Saamgestelde materiale', 'Composite materials'),
        pic: 'factory',
        text: B(
          'Soms word twee materiale gekombineer om die beste van albei te kry. Dit is ’n saamgestelde materiaal. Gewapende beton is beton met staalstawe daarin: beton is sterk teen druk maar swak teen trek; staal is sterk teen trek. Saam is hulle sterk teen albei.\n\nVesselgas (glasvesel) kombineer fyn glasdrade met hars en word gebruik vir bote en motorpanele. Plywood het dun lae hout met die grein in verskillende rigtings gelym, so dit buig en splits nie so maklik nie.',
          'Sometimes two materials are combined to get the best of both. This is a composite material. Reinforced concrete is concrete with steel rods in it: concrete is strong against pushing but weak against pulling; steel is strong against pulling. Together they are strong against both.\n\nFibreglass combines fine glass threads with resin and is used for boats and car panels. Plywood has thin layers of wood glued with the grain in different directions, so it does not bend or split as easily.'),
      },
    ],
    asks: [
      A(1, ['Watter materiaal is natuurlik?', 'Which material is natural?'], ['Katoen', 'Cotton'], [['Plastiek', 'Plastic'], ['Glas', 'Glass'], ['Staal', 'Steel']], ['Katoen kom uit ’n plant; die ander word in fabrieke gemaak.', 'Cotton comes from a plant; the others are made in factories.']),
      A(1, ['Wat beteken waterdig?', 'What does waterproof mean?'], ['Water gaan nie deur nie', 'Water does not go through'], [['Dit suig water in', 'It soaks up water'], ['Dit warm op in water', 'It heats up in water'], ['Dit swem altyd', 'It always floats']], ['Waterdig materiale soos plastiek hou water uit.', 'Waterproof materials like plastic keep water out.']),
      A(1, ['Watter materiaal is ’n goeie geleier van elektrisiteit?', 'Which material is a good conductor of electricity?'], ['Koper', 'Copper'], [['Rubber', 'Rubber'], ['Hout', 'Wood'], ['Glas', 'Glass']], ['Koper laat elektrisiteit maklik deur en word vir drade gebruik.', 'Copper lets electricity through easily and is used for wires.']),
      A(1, ['Watter eienskap het rubber?', 'Which property does rubber have?'], ['Buigbaar', 'Flexible'], [['Bros', 'Brittle'], ['Baie hard', 'Very hard'], ['Magneties', 'Magnetic']], ['Rubber kan rek en terugspring.', 'Rubber can stretch and spring back.']),

      A(2, ['Wat beteken bros?', 'What does brittle mean?'], ['Dit breek skielik as dit hard getref word', 'It breaks suddenly when hit hard'], [['Dit buig maklik terug', 'It bends back easily'], ['Dit is baie sag', 'It is very soft'], ['Dit suig water in', 'It soaks up water']], ['Glas is bros: dit buig nie voor dit breek nie.', 'Glass is brittle: it does not bend before it breaks.']),
      A(2, ['Hoekom word ’n koperdraad met plastiek bedek?', 'Why is a copper wire covered in plastic?'], ['Plastiek is ’n isolator en keer dat die elektrisiteit lek of skok gee', 'Plastic is an insulator and stops the electricity leaking or shocking'], [['Plastiek is ’n beter geleier as koper', 'Plastic is a better conductor than copper'], ['Plastiek maak die koper warm', 'Plastic makes the copper warm'], ['Koper verbrand sonder plastiek in die son', 'Copper burns without plastic in the sun']], ['Die koper dra die stroom; die plastiek hou dit binne en jou veilig.', 'The copper carries the current; the plastic keeps it in and keeps you safe.']),
      A(2, ['Wat is ’n absorberende materiaal?', 'What is an absorbent material?'], ['Een wat water insuig, soos ’n spons', 'One that soaks up water, like a sponge'], [['Een wat water uithou', 'One that keeps water out'], ['Een wat elektrisiteit lei', 'One that conducts electricity'], ['Een wat maklik breek', 'One that breaks easily']], ['Katoen en sponse suig water in; dis hoekom ’n handdoek van katoen is.', 'Cotton and sponges soak up water; that is why a towel is made of cotton.']),
      A(2, ['Hoekom is ’n pot se handvatsel van plastiek of hout?', 'Why is a pot’s handle made of plastic or wood?'], ['Hulle is hitte-isolators en word nie vinnig warm nie', 'They are heat insulators and do not get hot quickly'], [['Hulle is goeie hitte-geleiers', 'They are good heat conductors'], ['Hulle is goedkoper as water', 'They are cheaper than water'], ['Hulle smelt nooit', 'They never melt']], ['Metaal lei hitte van die pot na jou hand; plastiek en hout doen dit swak.', 'Metal carries heat from the pot to your hand; plastic and wood do this poorly.']),
      A(2, ['Wat is gewapende beton?', 'What is reinforced concrete?'], ['Beton met staalstawe daarin', 'Concrete with steel rods in it'], [['Beton met water bo-op', 'Concrete with water on top'], ['Beton wat gebak is', 'Concrete that has been baked'], ['Suiwer staal', 'Pure steel']], ['Die staal help waar beton swak is teen trek.', 'The steel helps where concrete is weak against pulling.']),
      A(2, ['Watter eienskap het ’n diamant?', 'Which property does a diamond have?'], ['Baie hard', 'Very hard'], [['Baie buigbaar', 'Very flexible'], ['Absorberend', 'Absorbent'], ['Sag', 'Soft']], ['Diamant is die hardste natuurlike materiaal en krap amper alles.', 'Diamond is the hardest natural material and scratches almost everything.']),

      A(3, ['’n Skoensool moet waterdig en buigbaar wees. Watter materiaal pas die beste?', 'A shoe sole must be waterproof and flexible. Which material suits best?'], ['Rubber', 'Rubber'], [['Glas', 'Glass'], ['Katoen', 'Cotton'], ['Gips', 'Plaster']], ['Rubber is albei: dit hou water uit en buig saam met jou voet.', 'Rubber is both: it keeps water out and bends with your foot.']),
      A(3, ['Waarom is staal beter as glas vir ’n fietsraam?', 'Why is steel better than glass for a bicycle frame?'], ['Staal is sterk en taai; glas is bros en breek skielik', 'Steel is strong and tough; glass is brittle and breaks suddenly'], [['Glas is te swaar', 'Glass is too heavy'], ['Staal is deursigtig', 'Steel is see-through'], ['Glas lei te veel hitte', 'Glass conducts too much heat']], ['’n Raam moet slae vat sonder om te splinter.', 'A frame must take knocks without shattering.']),
      A(3, ['Wat is die voordeel van ’n saamgestelde materiaal?', 'What is the advantage of a composite material?'], ['Dit kombineer die goeie eienskappe van twee materiale', 'It combines the good properties of two materials'], [['Dit is altyd goedkoper', 'It is always cheaper'], ['Dit kan nie breek nie', 'It cannot break'], ['Dit is altyd natuurlik', 'It is always natural']], ['Soos staal en beton: elkeen dek die ander se swakheid.', 'Like steel and concrete: each covers the other’s weakness.']),
      A(3, ['Plywood se lae hout het die grein in verskillende rigtings. Hoekom?', 'Plywood’s layers of wood have the grain in different directions. Why?'], ['Dit maak dit minder geneig om te splits of te buig', 'It makes it less likely to split or bend'], [['Dit maak die hout waterdig', 'It makes the wood waterproof'], ['Dit maak die hout ligter', 'It makes the wood lighter'], ['Dit is net vir kleur', 'It is only for colour']], ['Hout splits langs die grein; kruisende lae keer dit.', 'Wood splits along the grain; crossed layers stop that.']),
      A(3, ['’n Oondhandskoen moet:', 'An oven glove must be:'], ['’n hitte-isolator wees', 'a heat insulator'], [['’n hitte-geleier wees', 'a heat conductor'], ['van metaal gemaak wees', 'made of metal'], ['bros wees', 'brittle']], ['Dit moet hitte weghou van jou hand.', 'It must keep heat away from your hand.']),
      A(3, ['Hoekom is herwinning van blikkies goed?', 'Why is recycling cans good?'], ['Dit spaar grondstowwe en energie', 'It saves raw materials and energy'], [['Dit maak blikkies bros', 'It makes cans brittle'], ['Dit maak blikkies swaarder', 'It makes cans heavier'], ['Dit gebruik meer energie as om nuwe te maak', 'It uses more energy than making new ones']], ['Metaal kan weer gesmelt en hergebruik word.', 'Metal can be melted again and reused.']),

      A(4, ['Jy toets drie materiale in ’n stroombaan met ’n battery en gloeilamp. Die lamp brand met A en C, nie met B nie. Watter gevolgtrekking is reg?', 'You test three materials in a circuit with a battery and a bulb. The bulb lights with A and C but not with B. Which conclusion is right?'], ['A en C is geleiers, B is ’n isolator', 'A and C are conductors, B is an insulator'], [['B is die sterkste', 'B is the strongest'], ['A en C is isolators', 'A and C are insulators'], ['B is ’n geleier wat te warm word', 'B is a conductor that gets too hot']], ['Die lamp brand net as stroom kan deurloop, dus lei A en C.', 'The bulb lights only if current can pass, so A and C conduct.']),
      A(4, ['Watter materiaal sal jy kies vir ’n handvatsel van ’n braai-vurk wat naby die vuur gebruik word?', 'Which material would you choose for the handle of a braai fork used near the fire?'], ['Hout', 'Wood'], [['Koper', 'Copper'], ['Aluminium', 'Aluminium'], ['Staal', 'Steel']], ['Hout is ’n isolator; metaal sou jou hand brand.', 'Wood is an insulator; metal would burn your hand.']),
      A(4, ['Beton is sterk teen kompressie maar swak teen spanning. In ’n balk wat buig, waar sit die staalstawe die beste?', 'Concrete is strong against compression but weak against tension. In a bending beam, where are steel rods best placed?'], ['Naby die onderkant waar die spanning is', 'Near the bottom where the tension is'], [['Naby die bokant waar die kompressie is', 'Near the top where the compression is'], ['Presies in die middel', 'Exactly in the middle'], ['Dit maak nie saak nie', 'It does not matter']], ['Die onderkant rek, so staal wat trek-sterk is, moet daar wees.', 'The bottom stretches, so tension-strong steel must be there.']),
      A(4, ['Hoekom word ’n materiaal soos glasvesel vir bote gebruik?', 'Why is a material like fibreglass used for boats?'], ['Dit is sterk, lig en waterdig', 'It is strong, light and waterproof'], [['Dit is absorberend', 'It is absorbent'], ['Dit is ’n goeie geleier van hitte', 'It is a good conductor of heat'], ['Dit is bros soos glas alleen', 'It is brittle like glass alone']], ['Dit kombineer die sterkte van vesels met waterdigte hars.', 'It combines the strength of fibres with waterproof resin.']),
      A(4, ['Watter eienskap het jy die minste nodig vir ’n skoolbank se tafelblad?', 'Which property do you need least for a school desk top?'], ['Elektriese geleiding', 'Electrical conduction'], [['Hardheid', 'Hardness'], ['Sterkte', 'Strength'], ['Dat dit glad kan wees', 'Smoothness']], ['Dit hoef nie elektrisiteit te lei nie, maar moet taai en sterk wees.', 'It need not conduct electricity, but it must be tough and strong.']),

      A(5, ['Hout en metaal pot-handvatsels: ’n metaal-handvatsel word deur dieselfde vuur baie warmer as ’n houtvatsel. Wat verklaar dit?', 'Wooden and metal pot handles: a metal handle in the same fire gets much hotter than a wooden one. What explains this?'], ['Metaal lei hitte vinnig weg van die vuur; hout lei dit stadig', 'Metal moves heat quickly from the fire; wood moves it slowly'], [['Metaal is swaarder', 'Metal is heavier'], ['Hout is beter in die kou', 'Wood is better in the cold'], ['Metaal maak self hitte', 'Metal makes heat itself']], ['Dit hang af van die geleiding van hitte, nie van gewig nie.', 'It depends on heat conduction, not on weight.']),
      A(5, ['’n Ontwerper moet ’n draagbare, waterdige houer vir ’n selfoon in die reën maak wat ook ’n slag kan vat. Watter eienskappe moet die materiaal hê?', 'A designer must make a portable, waterproof case for a phone in the rain that can also take a knock. Which properties must the material have?'], ['Waterdig, taai en buigbaar', 'Waterproof, tough and flexible'], [['Absorberend, bros en hard', 'Absorbent, brittle and hard'], ['Geleier, bros en swaar', 'Conductor, brittle and heavy'], ['Absorberend, sag en swaar', 'Absorbent, soft and heavy']], ['Dit moet water uithou en ’n slag absorbeer sonder om te breek.', 'It must keep water out and take a knock without breaking.']),
      A(5, ['Waarom word gewapende beton gebruik in plaas van net beton vir brûe, al is staal duurder?', 'Why is reinforced concrete used instead of only concrete for bridges, even though steel is more expensive?'], ['Beton alleen kan nie trekkrag hanteer nie en sal kraak; die staal voorkom dit', 'Concrete alone cannot handle pulling and would crack; the steel prevents it'], [['Staal is goedkoper as beton', 'Steel is cheaper than concrete'], ['Beton word sag in die reën', 'Concrete goes soft in the rain'], ['Dit gee ’n mooier kleur', 'It gives a nicer colour']], ['Die ekstra koste is dit werd; die brug is baie veiliger.', 'The extra cost is worth it; the bridge is much safer.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-levers',
    title: B('Meganismes: hefbome en koppelings', 'Mechanisms: levers and linkages'),
    blurb: B('Hoe kan jy ’n rots optel wat te swaar vir jou is?', 'How can you lift a rock that is too heavy for you?'),
    pic: 'level-slider',
    ages: ['9-11'],
    pages: [
      {
        title: B('Meganismes maak werk maklik', 'Mechanisms make work easier'),
        pic: 'wrench',
        text: B(
          '\'n Meganisme is ’n stel dele wat saam beweging en krag verander. ’n Skêr, ’n wippie en ’n fietsrem is meganismes.\n\nMeganismes kan krag kleiner of groter maak, die rigting verander of die beweging vinniger of stadiger maak. Sommige doen dit met hefbome, ander met ratte of katrolle.\n\nHierdie les gaan oor hefbome en koppelings.',
          'A mechanism is a set of parts that work together to change movement and force. Scissors, a seesaw and a bicycle brake are mechanisms.\n\nMechanisms can make a force smaller or bigger, change its direction or make movement faster or slower. Some do this with levers, others with gears or pulleys.\n\nThis lesson is about levers and linkages.'),
      },
      {
        title: B('Die hefboom', 'The lever'),
        pic: 'level-slider',
        text: B(
          '\'n Hefboom is ’n stywe balk wat om ’n vaste punt draai. Die draaipunt heet die steunpunt (fulcrum). Die voorwerp wat jy wil beweeg, is die las. Die krag wat jy toepas, is die inspanning.\n\nAs die steunpunt nader aan die las is as aan jou hand, hoef jy minder krag te gebruik, maar jy moet jou hand verder beweeg. Dit is hoe ’n koevoet ’n swaar klip lig.',
          'A lever is a stiff bar that turns around a fixed point. The turning point is called the fulcrum. The object you want to move is the load. The force you apply is the effort.\n\nIf the fulcrum is closer to the load than to your hand, you use less force, but you must move your hand further. This is how a crowbar lifts a heavy stone.'),
        diagram: {
          svg: leverSvg,
          parts: [
            { id: 'ful', x: 120, y: 205, name: B('Steunpunt', 'Fulcrum'), info: B('Die vaste punt waaromheen die hefboom draai.', 'The fixed point the lever turns around.') },
            { id: 'load', x: 60, y: 140, name: B('Las', 'Load'), info: B('Die swaar ding wat jy wil lig.', 'The heavy thing you want to lift.') },
            { id: 'eff', x: 335, y: 105, name: B('Inspanning', 'Effort'), info: B('Die krag wat jy aan die lang kant toepas.', 'The force you apply at the long end.') },
            { id: 'arm', x: 230, y: 240, name: B('Inspanningsarm', 'Effort arm'), info: B('Die afstand van die steunpunt tot waar jy druk. Hoe langer, hoe minder krag.', 'The distance from the fulcrum to where you push. The longer, the less force.') },
          ],
        },
      },
      {
        title: B('Drie klasse hefbome', 'Three classes of lever'),
        pic: 'balance-scale',
        text: B(
          'Hefbome word volgens die posisie van die steunpunt, die las en die inspanning verdeel.\n\nEerste klas: die steunpunt is tussen die las en die inspanning. Voorbeelde: wip, koevoet, skêr.\n\nTweede klas: die las is tussen die steunpunt en die inspanning. Voorbeelde: kruiwa, neutkraker, bottelopener.\n\nDerde klas: die inspanning is tussen die steunpunt en die las. Voorbeelde: spade, pinsetpaar, visstok. Hulle gee nie meer krag nie, maar maak die beweging groter en vinniger.',
          'Levers are divided into classes by the position of the fulcrum, the load and the effort.\n\nFirst class: the fulcrum is between the load and the effort. Examples: seesaw, crowbar, scissors.\n\nSecond class: the load is between the fulcrum and the effort. Examples: wheelbarrow, nutcracker, bottle opener.\n\nThird class: the effort is between the fulcrum and the load. Examples: spade, tweezers, fishing rod. They do not give more force, but they make the movement bigger and faster.'),
      },
      {
        title: B('Balans en die reël van die hefboom', 'Balance and the rule of the lever'),
        pic: 'balance-scale',
        text: B(
          'Hoe ver ’n krag van die steunpunt af werk, maak saak. Vermenigvuldig krag met afstand: dit gee die draaieffek.\n\nOp ’n wip balanseer twee mense as hul draaieffekte gelyk is. Voorbeeld: ’n kind van 30 kg sit 2 m van die steunpunt (30 × 2 = 60). ’n Kind van 20 kg balanseer dit as hy 3 m ver sit (20 × 3 = 60).\n\nSo kan ’n ligte persoon ’n swaar persoon balanseer deur verder weg te sit.',
          'How far from the fulcrum a force acts matters. Multiply the force by the distance: this gives the turning effect.\n\nOn a seesaw two people balance when their turning effects are equal. Example: a child of 30 kg sits 2 m from the fulcrum (30 × 2 = 60). A child of 20 kg balances it by sitting 3 m away (20 × 3 = 60).\n\nSo a light person can balance a heavy person by sitting further away.'),
      },
      {
        title: B('Koppelings', 'Linkages'),
        pic: 'gear',
        text: B(
          '\'n Koppeling is ’n stel stawe wat met draaipunte verbind is en beweging van een plek na ’n ander oordra. Daar is ’n inset (waar jy druk of trek) en ’n uitset (die beweging wat gebeur).\n\nSommige koppelings keer die rigting om: druk jy links, gaan die uitset regs (soos ’n skêr). Ander laat beweging in dieselfde rigting maar elders gebeur, soos ’n parallelle koppeling wat ’n gereedskapkis se laaie laat opkom. ’n Hoekhefboom (bell crank) verander beweging deur 90 grade, soos in ’n fietsrem.',
          'A linkage is a set of bars joined at pivots that passes movement from one place to another. There is an input (where you push or pull) and an output (the movement that happens).\n\nSome linkages reverse the direction: if you push left, the output goes right (like scissors). Others pass movement in the same direction but somewhere else, like a parallel linkage that raises the trays of a toolbox. A bell crank changes movement through 90 degrees, as in a bicycle brake.'),
        fun: B('Archimedes het gesê: "Gee my ’n steunpunt en ’n lang hefboom en ek sal die wêreld beweeg."', 'Archimedes said: "Give me a place to stand and a long enough lever and I will move the world."'),
      },
    ],
    asks: [
      A(1, ['Hoe heet die vaste punt waaromheen ’n hefboom draai?', 'What is the fixed point a lever turns around called?'], ['Steunpunt (fulcrum)', 'Fulcrum'], [['Las', 'Load'], ['Inspanning', 'Effort'], ['Draad', 'Thread']], ['Die steunpunt hou die hefboom vas terwyl dit draai.', 'The fulcrum holds the lever while it turns.']),
      A(1, ['Wat is die las?', 'What is the load?'], ['Die voorwerp wat jy wil beweeg', 'The object you want to move'], [['Die krag wat jy gebruik', 'The force you use'], ['Die steunpunt', 'The fulcrum'], ['Die lengte van die hefboom', 'The length of the lever']], ['Die las is wat die hefboom lig of beweeg.', 'The load is what the lever lifts or moves.']),
      A(1, ['Watter een is ’n eerste-klas hefboom?', 'Which is a first-class lever?'], ['’n Wip', 'A seesaw'], [['’n Kruiwa', 'A wheelbarrow'], ['’n Visstok', 'A fishing rod'], ['’n Neutkraker', 'A nutcracker']], ['By ’n wip is die steunpunt tussen die twee kante.', 'On a seesaw the fulcrum is between the two sides.']),
      A(1, ['Wat is ’n koppeling?', 'What is a linkage?'], ['Stawe wat met draaipunte verbind is en beweging oordra', 'Bars joined at pivots that pass on movement'], [['’n Tou oor ’n katrol', 'A rope over a pulley'], ['’n Stel tande wat inmekaar pas', 'A set of teeth that fit into each other'], ['’n Soort elektriese draad', 'A kind of electric wire']], ['Koppelings het draaipunte en verbind inset met uitset.', 'Linkages have pivots and connect input to output.']),

      A(2, ['Hoe kry jy minder krag nodig by ’n hefboom?', 'How do you need less force with a lever?'], ['Druk verder van die steunpunt af', 'Push further from the fulcrum'], [['Druk nader aan die steunpunt', 'Push closer to the fulcrum'], ['Gebruik ’n korter hefboom', 'Use a shorter lever'], ['Verskuif die steunpunt weg van die las', 'Move the fulcrum away from the load']], ['’n Langer inspanningsarm gee meer draaieffek vir dieselfde krag.', 'A longer effort arm gives more turning effect for the same force.']),
      A(2, ['Watter een is ’n tweede-klas hefboom?', 'Which is a second-class lever?'], ['’n Kruiwa', 'A wheelbarrow'], [['’n Skêr', 'Scissors'], ['’n Pinsetpaar', 'Tweezers'], ['’n Wip', 'A seesaw']], ['By ’n kruiwa is die las tussen die wiel (steunpunt) en jou hande.', 'In a wheelbarrow the load is between the wheel (fulcrum) and your hands.']),
      A(2, ['Watter een is ’n derde-klas hefboom?', 'Which is a third-class lever?'], ['’n Visstok', 'A fishing rod'], [['’n Koevoet', 'A crowbar'], ['’n Neutkraker', 'A nutcracker'], ['’n Bottelopener', 'A bottle opener']], ['By ’n visstok is jou hand (inspanning) tussen die steunpunt en die lyn.', 'In a fishing rod your hand (effort) is between the fulcrum and the line.']),
      A(2, ['Wat is die draaieffek van ’n krag?', 'What is the turning effect of a force?'], ['Krag × afstand van die steunpunt', 'Force × distance from the fulcrum'], [['Krag + afstand', 'Force + distance'], ['Net die krag', 'Only the force'], ['Krag ÷ gewig', 'Force ÷ weight']], ['Dit hang af van beide hoe groot die krag is en hoe ver dit werk.', 'It depends on both how large the force is and how far it acts.']),
      A(2, ['Wat doen ’n hoekhefboom (bell crank)?', 'What does a bell crank do?'], ['Verander beweging deur 90 grade', 'Changes movement through 90 degrees'], [['Maak krag 90 keer groter', 'Makes force 90 times bigger'], ['Draai ratte vinniger', 'Turns gears faster'], ['Hou ’n las dryf', 'Keeps a load floating']], ['Dit verander die rigting van die beweging, soos by ’n fietsrem.', 'It changes the direction of the movement, as in a bicycle brake.']),
      A(2, ['By ’n skêr word die beweging van jou vingers omgekeer. Dit is:', 'In scissors the movement of your fingers is reversed. This is:'], ['Omgekeerde beweging in ’n koppeling', 'Reverse movement in a linkage'], [['Gelyke beweging', 'Equal movement'], ['Bewegingloosheid', 'No movement'], ['Net kompressie', 'Only compression']], ['Die ene mes gaan op as die ander af gaan.', 'One blade goes up as the other goes down.']),

      A(3, ['’n 30 kg-kind sit 2 m van die steunpunt van ’n wip. Waar moet ’n 20 kg-kind sit om te balanseer?', 'A 30 kg child sits 2 m from the fulcrum of a seesaw. Where must a 20 kg child sit to balance?'], ['3 m van die steunpunt', '3 m from the fulcrum'], [['1 m van die steunpunt', '1 m from the fulcrum'], ['2 m van die steunpunt', '2 m from the fulcrum'], ['4 m van die steunpunt', '4 m from the fulcrum']], ['30 × 2 = 60. 60 ÷ 20 = 3 m.', '30 × 2 = 60. 60 ÷ 20 = 3 m.']),
      A(3, ['Waarom help ’n langer handvatsel aan ’n moersleutel om ’n vas moer los te kry?', 'Why does a longer handle on a spanner help to loosen a tight nut?'], ['Dieselfde krag werk oor ’n groter afstand, wat meer draaieffek gee', 'The same force acts over a bigger distance, giving more turning effect'], [['’n Langer handvatsel is swaarder', 'A longer handle is heavier'], ['Dit maak die moer kleiner', 'It makes the nut smaller'], ['Dit verander die steunpunt na die moer se rand', 'It changes the fulcrum to the edge of the nut']], ['Meer afstand beteken meer draaieffek.', 'More distance means more turning effect.']),
      A(3, ['Watter een gee nie ’n kleiner krag nie, maar ’n groter, vinniger beweging?', 'Which one does not give a smaller force but a bigger, faster movement?'], ['Derde-klas hefboom soos ’n spade', 'A third-class lever like a spade'], [['Koevoet', 'Crowbar'], ['Kruiwa', 'Wheelbarrow'], ['Neutkraker', 'Nutcracker']], ['By ’n derde klas is die inspanning nader aan die steunpunt as die las.', 'In a third-class lever the effort is closer to the fulcrum than the load.']),
      A(3, ['By ’n koevoet is die steunpunt naby die klip. Waarom?', 'In a crowbar the fulcrum is near the stone. Why?'], ['Sodat die inspanningsarm baie langer as die lasarm is', 'So that the effort arm is much longer than the load arm'], [['Sodat die klip lig word', 'So that the stone becomes light'], ['Sodat die staaf buig', 'So that the bar bends'], ['Sodat die hefboom korter is', 'So that the lever is shorter']], ['Lang inspanningsarm betekent klein krag lig ’n groot las.', 'A long effort arm means a small force lifts a big load.']),
      A(3, ['Op ’n wip sit twee kinders ewe swaar en ewe ver. Wat gebeur?', 'Two children of equal weight sit the same distance from the fulcrum of a seesaw. What happens?'], ['Dit balanseer', 'It balances'], [['Die linkerkant gaan af', 'The left side goes down'], ['Die regterkant gaan af', 'The right side goes down'], ['Dit begin vinnig draai', 'It starts to spin fast']], ['Gelyke draaieffekte aan weerskante.', 'Equal turning effects on both sides.']),
      A(3, ['Hoekom is ’n kruiwa se las naby die wiel ideaal?', 'Why is a wheelbarrow’s load best close to the wheel?'], ['Die lasarm is kort, so jy lig die las met minder krag', 'The load arm is short, so you lift the load with less force'], [['Jy hoef dan nie te druk nie', 'You do not need to push then'], ['Die wiel word dan sterker', 'The wheel then becomes stronger'], ['Die kruiwa dryf dan', 'The barrow then floats']], ['Hoe nader die las aan die steunpunt, hoe makliker die lig.', 'The closer the load to the fulcrum, the easier the lift.']),

      A(4, ['’n Wip se een kant het 40 kg op 1,5 m. Hoeveel kg op 2 m aan die ander kant balanseer dit?', 'One side of a seesaw has 40 kg at 1.5 m. How many kg at 2 m on the other side balances it?'], ['30 kg', '30 kg'], [['20 kg', '20 kg'], ['40 kg', '40 kg'], ['53 kg', '53 kg']], ['40 × 1,5 = 60. 60 ÷ 2 = 30.', '40 × 1.5 = 60. 60 ÷ 2 = 30.']),
      A(4, ['Jy lig ’n las met ’n hefboom: die lasarm is 20 cm, die inspanningsarm is 80 cm. Hoeveel keer kleiner is die krag wat jy nodig het (ignoreer wrywing)?', 'You lift a load with a lever: the load arm is 20 cm, the effort arm is 80 cm. How many times smaller is the force you need (ignoring friction)?'], ['4 keer kleiner', '4 times smaller'], [['2 keer kleiner', '2 times smaller'], ['16 keer kleiner', '16 times smaller'], ['60 keer kleiner', '60 times smaller']], ['80 ÷ 20 = 4.', '80 ÷ 20 = 4.']),
      A(4, ['In dieselfde situasie: as jou hand 10 cm beweeg, hoe ver beweeg die las?', 'In the same situation: if your hand moves 10 cm, how far does the load move?'], ['2,5 cm', '2.5 cm'], [['10 cm', '10 cm'], ['40 cm', '40 cm'], ['0 cm', '0 cm']], ['Wat jy aan krag spaar, verloor jy aan afstand: 10 ÷ 4 = 2,5.', 'What you save in force you lose in distance: 10 ÷ 4 = 2.5.']),
      A(4, ['Waarom moet jy by ’n visstok jou hand ’n bietjie beweeg om die punt ver te laat beweeg?', 'Why do you move your hand a little at a fishing rod to make the tip move far?'], ['Die inspanning is naby die steunpunt, so klein beweging gee groot beweging aan die punt', 'The effort is near the fulcrum, so a small movement gives a large movement at the tip'], [['Die lyn trek die hand', 'The line pulls the hand'], ['Die visstok is ’n tweede-klas hefboom', 'The fishing rod is a second-class lever'], ['Die visstok het geen steunpunt nie', 'The fishing rod has no fulcrum']], ['Dit ruil krag in vir spoed en afstand.', 'It trades force for speed and distance.']),
      A(4, ['Waarom sny jy dik karton makliker diep in die skêr, naby die skroef?', 'Why is thick card easier to cut deep in the scissors, close to the pivot?'], ['Die lasarm is korter, so dieselfde krag gee meer snykrag', 'The load arm is shorter, so the same force gives more cutting force'], [['Die lemme is daar skerper', 'The blades are sharper there'], ['Skêre het geen steunpunt nie', 'Scissors have no fulcrum'], ['Die karton raak dunner', 'The card becomes thinner']], ['Die skroef is die steunpunt: hoe nader die las daaraan, hoe groter die voordeel.', 'The pivot is the fulcrum: the closer the load is to it, the bigger the advantage.']),

      A(5, ['’n Leerder beweer dat ’n hefboom "gratis energie" gee omdat ’n klein krag ’n groot las lig. Wat is reg?', 'A learner claims that a lever gives "free energy" because a small force lifts a large load. What is right?'], ['Die klein krag moet oor ’n groter afstand beweeg; die werk bly dieselfde', 'The small force must move over a longer distance; the work stays the same'], [['Dit is waar, hefbome skep energie', 'It is true, levers create energy'], ['Hefbome gebruik meer energie as hande', 'Levers use more energy than hands'], ['Krag en afstand is onverwant', 'Force and distance are unrelated']], ['Krag × afstand aan die inset is gelyk aan krag × afstand aan die uitset (sonder wrywing).', 'Force × distance at the input equals force × distance at the output (without friction).']),
      A(5, ['’n Kruiwa het ’n las van 60 kg 0,5 m van die wiel. Jy lig by 1,5 m. Watter krag (in kg-ekwivalent) is nodig om dit te lig?', 'A wheelbarrow has a load of 60 kg 0.5 m from the wheel. You lift at 1.5 m. What force (in kg equivalent) is needed to lift it?'], ['20 kg', '20 kg'], [['30 kg', '30 kg'], ['60 kg', '60 kg'], ['180 kg', '180 kg']], ['60 × 0,5 = 30. 30 ÷ 1,5 = 20.', '60 × 0.5 = 30. 30 ÷ 1.5 = 20.']),
      A(5, ['’n Wipplank is 4 m lank met die steunpunt in die middel. ’n Kind van 40 kg sit by die einde. Waar moet ’n 80 kg-volwassene sit om te balanseer?', 'A seesaw plank is 4 m long with the fulcrum in the middle. A 40 kg child sits at the end. Where must an 80 kg adult sit to balance?'], ['1 m van die steunpunt', '1 m from the fulcrum'], [['0,5 m van die steunpunt', '0.5 m from the fulcrum'], ['2 m van die steunpunt', '2 m from the fulcrum'], ['4 m van die steunpunt', '4 m from the fulcrum']], ['40 × 2 = 80. 80 ÷ 80 = 1 m.', '40 × 2 = 80. 80 ÷ 80 = 1 m.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-gears',
    title: B('Ratte, katrolle en bande', 'Gears, pulleys and belts'),
    blurb: B('Hoe maak ’n fiets dit makliker om teen ’n berg op te ry?', 'How does a bicycle make it easier to ride up a hill?'),
    pic: 'gear',
    ages: ['9-11'],
    pages: [
      {
        title: B('Ratte', 'Gears'),
        pic: 'gear',
        text: B(
          '\'n Rat is ’n wiel met tande. Wanneer die tande van twee ratte inmekaar pas, dryf die een rat die ander aan. Die rat wat jy draai (of wat deur ’n enjin gedraai word) heet die dryfrat. Die een wat dan draai, is die gedrewe rat.\n\nTwee ratte wat inmekaar pas, draai in teenoorgestelde rigtings. As die dryfrat kloksgewys draai, draai die gedrewe rat teen die klok in.',
          'A gear is a wheel with teeth. When the teeth of two gears fit into each other, one gear drives the other. The gear you turn (or that an engine turns) is called the driver. The one that then turns is the driven gear.\n\nTwo gears that mesh turn in opposite directions. If the driver turns clockwise, the driven gear turns anticlockwise.'),
        diagram: {
          svg: gearSvg,
          parts: [
            { id: 'drv', x: 100, y: 105, name: B('Dryfrat', 'Driver gear'), info: B('Die groot rat met 20 tande wat gedraai word.', 'The large gear with 20 teeth that is turned.') },
            { id: 'axle', x: 140, y: 150, name: B('As', 'Axle'), info: B('Die stang waaromheen die rat draai.', 'The rod the gear turns around.') },
            { id: 'mesh', x: 210, y: 150, name: B('Tande wat inmekaar pas', 'Meshing teeth'), info: B('Hier druk die tande teen mekaar en gee die beweging deur.', 'Here the teeth push against each other and pass on the movement.') },
            { id: 'drn', x: 262, y: 175, name: B('Gedrewe rat', 'Driven gear'), info: B('Die klein rat met 10 tande draai twee keer vir elke draai van die groot rat.', 'The small gear with 10 teeth turns twice for every turn of the large gear.') },
          ],
        },
      },
      {
        title: B('Ratverhouding', 'Gear ratio'),
        pic: 'balance-scale',
        text: B(
          'Ratverhouding vergelyk die aantal tande van die gedrewe rat met dié van die dryfrat. Voorbeeld: ’n dryfrat met 10 tande dryf ’n gedrewe rat met 30 tande. Die verhouding is 30 : 10, dus 3 : 1.\n\nDie gedrewe rat draai drie keer stadiger: elke keer as die dryfrat 3 draaie maak, draai die gedrewe rat net een keer. Maar dit draai met meer draaikrag.\n\nAs die gedrewe rat kleiner is, draai dit vinniger, maar met minder draaikrag.',
          'Gear ratio compares the number of teeth on the driven gear with the driver. Example: a driver with 10 teeth drives a driven gear with 30 teeth. The ratio is 30 : 10, so 3 : 1.\n\nThe driven gear turns three times slower: every time the driver makes 3 turns, the driven gear turns only once. But it turns with more turning force.\n\nIf the driven gear is smaller, it turns faster but with less turning force.'),
      },
      {
        title: B('Bande en kettings', 'Belts and chains'),
        pic: 'link',
        text: B(
          'Ratte hoef nie aan mekaar te raak nie. ’n Band (soos in ’n motor se waaiergordel) of ’n ketting verbind twee wiele wat ver van mekaar af is en laat hulle in dieselfde rigting draai.\n\nBande en kettings gebruik wrywing of tande. ’n Band kan gly, wat veilig is as iets vassit, maar dit maak ook dat die wiele nie presies ooreenstem nie. ’n Ketting het geen gly nie, daarom word dit op fietse gebruik.\n\nAs jy die band kruis, draai die twee wiele in teenoorgestelde rigtings.',
          'Gears do not have to touch each other. A belt (like a car’s fan belt) or a chain connects two wheels that are far apart and makes them turn in the same direction.\n\nBelts use friction or teeth. A belt can slip, which is safe if something jams, but it also means the wheels do not match exactly. A chain does not slip, which is why it is used on bicycles.\n\nIf you cross the belt, the two wheels turn in opposite directions.'),
      },
      {
        title: B('Katrolle', 'Pulleys'),
        pic: 'ladder',
        text: B(
          '\'n Katrol is ’n wiel met ’n groef waarin ’n tou loop. ’n Vaste katrol hang aan ’n plek vas: dit verander net die rigting van jou trek, so jy kan afwaarts trek om iets op te lig. Dit maak die krag nie kleiner nie.\n\n’n Beweegbare katrol beweeg saam met die las. Die gewig word deur twee toue gedra, so jy gebruik net half die krag, maar jy moet twee keer soveel tou intrek. ’n Katrolstelsel met veelvuldige katrolle (blok-en-takel) kan baie swaar vragte lig.',
          'A pulley is a wheel with a groove in which a rope runs. A fixed pulley is attached in one place: it only changes the direction of your pull, so you can pull down to lift something. It does not make the force smaller.\n\nA movable pulley moves with the load. The weight is carried by two ropes, so you use only half the force, but you must pull in twice as much rope. A pulley system with many pulleys (block and tackle) can lift very heavy loads.'),
      },
      {
        title: B('Ratte wat rigting verander', 'Gears that change direction'),
        pic: 'wrench',
        text: B(
          'Daar is spesiale ratte vir spesiale take. ’n Tandstang en rondsel verander draai na reguitlynbeweging: dit is hoe ’n stuurstelsel in sommige motors en ’n sekere tipe hysbak werk. ’n Keëlrat verander die draairigting deur 90 grade, soos in ’n handboor. ’n Wurmrat gee ’n baie groot verhouding in ’n klein spasie en kan nie agteruit gedryf word nie, wat dit goed maak vir kitaarstemsleutels.\n\nAs jy op ’n fiets ’n klein agterwiel kies, trap jy swaarder maar ry jy vinniger; ’n groot agterwiel is makliker om teen ’n helling op te ry.',
          'There are special gears for special jobs. A rack and pinion changes turning into straight-line movement: this is how a car’s steering and some types of lifts work. A bevel gear changes the direction of turning through 90 degrees, as in a hand drill. A worm gear gives a very large ratio in a small space and cannot be driven backwards, which makes it good for guitar tuners.\n\nOn a bicycle, if you choose a small back sprocket, you pedal harder but go faster; a large back sprocket is easier for going up a hill.'),
        fun: B('Die Antikythera-meganisme, meer as 2000 jaar oud, het ratte gebruik om die posisies van die son en maan te voorspel.', 'The Antikythera mechanism, more than 2000 years old, used gears to predict the positions of the sun and moon.'),
      },
    ],
    asks: [
      A(1, ['Wat is ’n dryfrat?', 'What is a driver gear?'], ['Die rat wat gedraai word en ’n ander rat aandryf', 'The gear that is turned and drives another gear'], [['Die rat wat altyd die grootste is', 'The gear that is always the largest'], ['Die rat sonder tande', 'The gear without teeth'], ['Die rat wat vasstaan', 'The gear that stands still']], ['Die dryfrat gee die beweging deur.', 'The driver gives the movement on.']),
      A(1, ['Twee ratte wat inmekaar pas, draai:', 'Two gears that mesh turn:'], ['In teenoorgestelde rigtings', 'In opposite directions'], [['In dieselfde rigting', 'In the same direction'], ['Altyd teen dieselfde spoed', 'Always at the same speed'], ['Glad nie', 'Not at all']], ['Die tande druk teen mekaar, so die rigtings keer om.', 'The teeth push against each other, so the directions reverse.']),
      A(1, ['Wat doen ’n vaste katrol?', 'What does a fixed pulley do?'], ['Dit verander die rigting van die trek', 'It changes the direction of the pull'], [['Dit maak die las ligter', 'It makes the load lighter'], ['Dit maak die las vinniger', 'It makes the load faster'], ['Dit verdubbel die krag', 'It doubles the force']], ['Jy trek af, die las gaan op.', 'You pull down, the load goes up.']),
      A(1, ['Watter een word op fietse gebruik om die pedale aan die agterwiel te verbind?', 'Which one is used on bicycles to connect the pedals to the back wheel?'], ['’n Ketting', 'A chain'], [['’n Veer', 'A spring'], ['’n Spieël', 'A mirror'], ['’n Magneet', 'A magnet']], ['Die ketting loop oor tande aan albei kante.', 'The chain runs over teeth at both ends.']),

      A(2, ['’n Dryfrat het 10 tande en die gedrewe rat 30 tande. Wat is die ratverhouding?', 'A driver has 10 teeth and the driven gear 30 teeth. What is the gear ratio?'], ['3 : 1', '3 : 1'], [['1 : 3', '1 : 3'], ['10 : 30 = 1 : 1', '10 : 30 = 1 : 1'], ['40 : 1', '40 : 1']], ['30 ÷ 10 = 3.', '30 ÷ 10 = 3.']),
      A(2, ['Met die verhouding 3 : 1, hoe draai die gedrewe rat?', 'With a ratio of 3 : 1, how does the driven gear turn?'], ['Drie keer stadiger as die dryfrat', 'Three times slower than the driver'], [['Drie keer vinniger', 'Three times faster'], ['Teen dieselfde spoed', 'At the same speed'], ['Dit draai glad nie', 'It does not turn']], ['Groter gedrewe rat beteken stadiger draai.', 'A larger driven gear means slower turning.']),
      A(2, ['Wat doen ’n klein gedrewe rat in vergelyking met die dryfrat?', 'What does a small driven gear do compared with the driver?'], ['Dit draai vinniger', 'It turns faster'], [['Dit draai stadiger', 'It turns slower'], ['Dit draai dieselfde spoed', 'It turns at the same speed'], ['Dit draai terug', 'It turns back']], ['Minder tande moet dieselfde afstand af, so dit draai meer.', 'Fewer teeth cover the same distance, so it turns more.']),
      A(2, ['Wat maak ’n band anders as ’n ketting?', 'What makes a belt different from a chain?'], ['’n Band kan gly; ’n ketting nie', 'A belt can slip; a chain cannot'], [['’n Band het tande wat vassit', 'A belt has teeth that lock'], ['’n Ketting is van rubber', 'A chain is made of rubber'], ['Bande draai nie wiele nie', 'Belts do not turn wheels']], ['Wrywingbande kan gly, kettings gryp tande.', 'Friction belts can slip, chains grip teeth.']),
      A(2, ['’n Vaste katrol, wat doen dit nie?', 'A fixed pulley: what does it not do?'], ['Dit maak die krag kleiner', 'It makes the force smaller'], [['Dit verander die rigting', 'It changes the direction'], ['Dit gebruik ’n tou', 'It uses a rope'], ['Dit het ’n wiel met ’n groef', 'It has a wheel with a groove']], ['Dit verander net rigting, nie krag nie.', 'It only changes direction, not force.']),
      A(2, ['Hoeveel toue dra die gewig by ’n beweegbare katrol?', 'How many ropes carry the weight in a movable pulley?'], ['Twee', 'Two'], [['Een', 'One'], ['Drie', 'Three'], ['Geen', 'None']], ['Die tou loop onder die katrol en terug op, so twee dele dra die las.', 'The rope goes under the pulley and back up, so two parts carry the load.']),

      A(3, ['Op ’n fiets trap jy teen ’n steil heuwel op. Watter agterwiel is die beste?', 'On a bicycle you pedal up a steep hill. Which back sprocket is best?'], ['’n Groot agterwiel (baie tande)', 'A large back sprocket (many teeth)'], [['’n Klein agterwiel (min tande)', 'A small back sprocket (few teeth)'], ['Geen agterwiel nie', 'No sprocket'], ['Dit maak nie saak nie', 'It does not matter']], ['Groot agterwiel gee ’n groot verhouding: swakker trap, meer krag by die wiel.', 'A large sprocket gives a large ratio: slower pedalling, more force at the wheel.']),
      A(3, ['Wat gebeur as jy die band tussen twee wiele kruis?', 'What happens if you cross the belt between two wheels?'], ['Die wiele draai in teenoorgestelde rigtings', 'The wheels turn in opposite directions'], [['Die wiele draai in dieselfde rigting', 'The wheels turn in the same direction'], ['Die wiele hou op draai', 'The wheels stop turning'], ['Die wiele draai vinniger', 'The wheels turn faster']], ['’n Gekruisde band draai die rigting om.', 'A crossed belt reverses the direction.']),
      A(3, ['By ’n beweegbare katrol is die krag wat jy nodig het:', 'With a movable pulley the force you need is:'], ['Die helfte van die gewig', 'Half of the weight'], [['Dieselfde as die gewig', 'The same as the weight'], ['Dubbel die gewig', 'Double the weight'], ['Die vierde deel van die gewig', 'A quarter of the weight']], ['Twee toue deel die las.', 'Two ropes share the load.']),
      A(3, ['Wat doen ’n keëlrat (bevel gear)?', 'What does a bevel gear do?'], ['Verander die draairigting deur 90 grade', 'Changes the direction of turning through 90 degrees'], [['Verander draai na reguit beweging', 'Changes turning into straight movement'], ['Vermenigvuldig krag 90 keer', 'Multiplies force 90 times'], ['Stop die rat', 'Stops the gear']], ['Die tande is op ’n skuins vlak gesny.', 'The teeth are cut on a slanted surface.']),
      A(3, ['Watter een verander draai na reguit beweging?', 'Which one changes turning into straight-line movement?'], ['Tandstang en rondsel', 'Rack and pinion'], [['Twee ewe groot ratte', 'Two gears of the same size'], ['’n Vaste katrol', 'A fixed pulley'], ['’n Wippie', 'A seesaw']], ['Die rondsel draai en beweeg die tandstaaf reguit.', 'The pinion turns and moves the toothed bar in a line.']),
      A(3, ['Hoekom gebruik kitaar-stemsleutels dikwels wurmratte?', 'Why do guitar tuners often use worm gears?'], ['Dit hou die posisie vas en kan nie agteruit gedryf word nie', 'They hold position and cannot be driven backwards'], [['Dit is goedkoper as ratte', 'They are cheaper than gears'], ['Dit maak die snare ligter', 'They make the strings lighter'], ['Dit speel musiek', 'They play music']], ['Die snaar kan die moer nie terugdraai nie.', 'The string cannot turn the tuner back.']),

      A(4, ['’n Dryfrat het 12 tande, die gedrewe rat 36. Die dryfrat draai 6 keer. Hoeveel keer draai die gedrewe rat?', 'A driver has 12 teeth, the driven gear 36. The driver turns 6 times. How many times does the driven gear turn?'], ['2 keer', '2 times'], [['6 keer', '6 times'], ['18 keer', '18 times'], ['3 keer', '3 times']], ['Verhouding 3 : 1, dus 6 ÷ 3 = 2.', 'Ratio 3 : 1, so 6 ÷ 3 = 2.']),
      A(4, ['’n Dryfrat het 40 tande, die gedrewe rat 10. Die dryfrat draai een keer. Hoeveel keer draai die gedrewe rat?', 'A driver has 40 teeth, the driven gear 10. The driver turns once. How many times does the driven gear turn?'], ['4 keer', '4 times'], [['Een keer', 'Once'], ['Een kwart keer', 'A quarter turn'], ['10 keer', '10 times']], ['40 tande verbygaan = 40 ÷ 10 = 4 draaie.', '40 teeth pass = 40 ÷ 10 = 4 turns.']),
      A(4, ['Ratte A (12 tande) dryf B (24) wat saam met C (8) op een as sit. C dryf D (16). Hoeveel keer draai D vir een draai van A?', 'Gear A (12 teeth) drives B (24) which sits on the same axle as C (8). C drives D (16). How many times does D turn for one turn of A?'], ['1/4 van ’n draai (A draai 4 keer vir een draai van D)', 'A quarter of a turn (A turns 4 times for one turn of D)'], [['1 keer', '1 time'], ['4 keer', '4 times'], ['2 keer', '2 times']], ['A→B: 24 ÷ 12 = 2 keer stadiger. C→D: 16 ÷ 8 = 2 keer stadiger. Saam 4 keer stadiger.', 'A→B: 24 ÷ 12 = 2 times slower. C→D: 16 ÷ 8 = 2 times slower. Together 4 times slower.']),
      A(4, ['Jy wil ’n las van 120 kg opdraai met ’n blok-en-takel wat 4 toue het wat die las dra. Hoeveel krag moet jy ongeveer trek (in kg-ekwivalent, sonder wrywing)?', 'You want to lift a 120 kg load with a block and tackle that has 4 ropes carrying the load. About how much force must you pull (in kg equivalent, without friction)?'], ['30 kg', '30 kg'], [['120 kg', '120 kg'], ['60 kg', '60 kg'], ['480 kg', '480 kg']], ['120 ÷ 4 = 30.', '120 ÷ 4 = 30.']),
      A(4, ['In dieselfde stelsel trek jy tou in totdat die las 1 m opgaan. Hoeveel tou trek jy in?', 'In the same system you pull in rope until the load rises 1 m. How much rope do you pull in?'], ['4 m', '4 m'], [['1 m', '1 m'], ['2 m', '2 m'], ['30 m', '30 m']], ['Krag word 4 keer kleiner, so afstand word 4 keer groter.', 'The force becomes 4 times smaller, so the distance becomes 4 times bigger.']),

      A(5, ['’n Fiets se voorste kettingwiel het 48 tande en die agterwiel 16. Hoeveel keer draai die agterwiel vir een volledige draai van die pedale?', 'A bicycle’s front chainwheel has 48 teeth and the back sprocket 16. How many times does the back wheel turn for one full turn of the pedals?'], ['3 keer', '3 times'], [['1 keer', '1 time'], ['1/3 keer', '1/3 time'], ['32 keer', '32 times']], ['48 ÷ 16 = 3.', '48 ÷ 16 = 3.']),
      A(5, ['Dieselfde fiets: die wiel se omtrek is 2 m. Hoe ver ry jy vir ’n draai van die pedale?', 'The same bicycle: the wheel’s circumference is 2 m. How far do you ride for one turn of the pedals?'], ['6 m', '6 m'], [['2 m', '2 m'], ['3 m', '3 m'], ['48 m', '48 m']], ['3 draaie van die wiel × 2 m = 6 m.', '3 wheel turns × 2 m = 6 m.']),
      A(5, ['Waarom word ’n klein rat wat ’n groot rat dryf gebruik wanneer groot draaikrag maar stadige draai nodig is?', 'Why is a small gear driving a large gear used when large turning force but slow turning is needed?'], ['Die gedrewe rat draai stadiger, maar met meer draaikrag', 'The driven gear turns more slowly but with more turning force'], [['Dit draai vinniger en met meer krag', 'It turns faster and with more force'], ['Dit gee gratis energie', 'It gives free energy'], ['Dit maak die boor ligter', 'It makes the drill lighter']], ['Ratte ruil spoed vir draaikrag; jy kan nie albei kry nie.', 'Gears trade speed for turning force; you cannot get both.']),
    ],
  },
  // =====================================================================
  {
    id: 'tech-circuits',
    title: B('Elektriese stroombane en komponente', 'Electrical circuits and components'),
    blurb: B('Waarom gaan al die ligte uit as een gloeilamp stukkend is?', 'Why do all the lights go out when one bulb breaks?'),
    pic: 'light-bulb',
    ages: ['6-8', '9-11'],
    pages: [
      {
        title: B('’n Stroombaan is ’n lus', 'A circuit is a loop'),
        pic: 'light-bulb',
        text: B(
          'Elektrisiteit kan net vloei as daar ’n volledige lus is, ’n stroombaan, van die battery se een pool deur drade en komponente terug na die ander pool. As die lus êrens oop is, vloei geen stroom nie.\n\nDie vloei van elektriese lading heet stroom. Dit vloei deur geleiers soos koper, en nie deur isolators soos plastiek nie. Dit is hoekom drade koperkern en plastiekbedekking het.',
          'Electricity can only flow if there is a complete loop, a circuit, from one terminal of the battery through wires and components back to the other terminal. If the loop is open anywhere, no current flows.\n\nThe flow of electric charge is called current. It flows through conductors like copper, and not through insulators like plastic. That is why wires have a copper core and plastic covering.'),
        fun: B('Eskom se kragstasies stuur elektrisiteit deur honderde kilometers se drade, maar dieselfde reël geld: die lus moet toe wees.', 'Eskom’s power stations send electricity through hundreds of kilometres of wires, but the same rule applies: the loop must be closed.'),
      },
      {
        title: B('Komponente van ’n stroombaan', 'Components of a circuit'),
        pic: 'battery',
        text: B(
          'Die battery gee die energie. Dit het ’n positiewe en ’n negatiewe pool. ’n Skakelaar maak die lus oop of toe. ’n Gloeilamp (of LED) verander elektriese energie in lig. ’n Weerstand beperk die stroom: dit maak dit moeiliker vir stroom om te vloei. ’n Zoemer maak geluid en ’n motor maak iets draai.\n\nIngenieurs teken stroombane met simbole, maar jy kan dit ook as prentjies sien.',
          'The battery provides the energy. It has a positive and a negative terminal. A switch opens or closes the loop. A bulb (or LED) changes electrical energy into light. A resistor limits the current: it makes it harder for current to flow. A buzzer makes sound and a motor makes something turn.\n\nEngineers draw circuits with symbols, but you can also see them as pictures.'),
        diagram: {
          svg: circuitSvg,
          parts: [
            { id: 'bat', x: 70, y: 150, name: B('Battery', 'Battery'), info: B('Die energiebron. Stroom vloei uit een pool en terug in die ander.', 'The energy source. Current flows out of one terminal and back into the other.') },
            { id: 'sw', x: 195, y: 47, name: B('Skakelaar (oop)', 'Switch (open)'), info: B('Die skakelaar is oop: die lus is gebreek, dus vloei geen stroom nie.', 'The switch is open: the loop is broken, so no current flows.') },
            { id: 'bulb', x: 330, y: 150, name: B('Gloeilamp', 'Bulb'), info: B('Die dun draad binne word warm en gloei as stroom daardeur vloei.', 'The thin wire inside gets hot and glows when current flows through it.') },
            { id: 'res', x: 200, y: 240, name: B('Weerstand', 'Resistor'), info: B('Beperk die stroom in die stroombaan.', 'Limits the current in the circuit.') },
            { id: 'wire', x: 130, y: 60, name: B('Draad', 'Wire'), info: B('Koperdraad lei die stroom; die plastiekbedekking is ’n isolator.', 'Copper wire carries the current; the plastic cover is an insulator.') },
          ],
        },
      },
      {
        title: B('Serieskakeling', 'Series circuits'),
        pic: 'high-voltage',
        text: B(
          'By ’n serieskakeling is die komponente een ná die ander in een enkele lus gekoppel. Daar is net een pad vir die stroom.\n\nAs een gloeilamp in ’n serie stukkend is, breek die lus en gaan almal uit. Ook deel meer gloeilampe in serie dieselfde battery-energie, so hulle brand dowwer. Meer batterye in serie gee ’n hoër spanning (volt) en gloeilampe brand helderder.',
          'In a series circuit the components are connected one after the other in a single loop. There is only one path for the current.\n\nIf one bulb in a series breaks, the loop breaks and all of them go out. Also, more bulbs in series share the same battery energy, so they glow dimmer. More batteries in series give a higher voltage (volts) and the bulbs glow brighter.'),
      },
      {
        title: B('Parallelskakeling', 'Parallel circuits'),
        pic: 'light-bulb',
        text: B(
          'By ’n parallelskakeling het die stroom meer as een pad: elke gloeilamp sit in sy eie tak. Die stroom verdeel by die vurk en kom weer saam.\n\nAs een gloeilamp stukkend is, hou die ander aan brand, want hul takke is nog heel. Elke gloeilamp kry die volle spanning van die battery, dus brand almal helder. Maar die battery word vinniger leeg, want meer stroom word getrek.\n\nDit is hoekom die ligte en kragpunte in jou huis parallel gekoppel is.',
          'In a parallel circuit the current has more than one path: each bulb is in its own branch. The current splits at the fork and joins again.\n\nIf one bulb breaks, the others stay on, because their branches are still intact. Each bulb gets the full voltage of the battery, so all glow brightly. But the battery drains faster, because more current is drawn.\n\nThis is why the lights and plug points in your house are connected in parallel.'),
      },
      {
        title: B('Veiligheid en stroom, spanning en weerstand', 'Safety, and current, voltage and resistance'),
        pic: 'shield',
        text: B(
          'Stroom word in ampère (A) gemeet, spanning in volt (V) en weerstand in ohm (Ω). Dink aan water in ’n pyp: spanning is die druk wat dit dryf, stroom is hoeveel water vloei en weerstand is hoe nou die pyp is.\n\nEen battery van ’n flitslig is ongeveer 1,5 V en veilig. Die muurprop in Suid-Afrika het 230 V en kan dodelik wees. Raak nooit aan ’n muurprop of kaal drade nie, hou elektrisiteit weg van water en gebruik ’n sekering of stroombreker. Doen jou eksperimente slegs met batterye.',
          'Current is measured in amperes (A), voltage in volts (V) and resistance in ohms (Ω). Think of water in a pipe: voltage is the pressure that drives it, current is how much water flows and resistance is how narrow the pipe is.\n\nOne torch battery is about 1.5 V and safe. The wall socket in South Africa is 230 V and can be deadly. Never touch a wall socket or bare wires, keep electricity away from water and use a fuse or circuit breaker. Do your experiments with batteries only.'),
      },
    ],
    asks: [
      A(1, ['Wanneer vloei stroom in ’n stroombaan?', 'When does current flow in a circuit?'], ['As die lus volledig toe is', 'When the loop is completely closed'], [['As die skakelaar oop is', 'When the switch is open'], ['Net as die battery nuut is', 'Only when the battery is new'], ['As daar geen draad is nie', 'When there is no wire']], ['Stroom het ’n deurlopende lus nodig.', 'Current needs a continuous loop.']),
      A(1, ['Wat doen ’n skakelaar?', 'What does a switch do?'], ['Maak die lus oop of toe', 'Opens or closes the loop'], [['Gee energie', 'Provides energy'], ['Maak lig', 'Makes light'], ['Meet spanning', 'Measures voltage']], ['’n Oop skakelaar breek die lus.', 'An open switch breaks the loop.']),
      A(1, ['Watter materiaal word vir die binnekant van elektriese drade gebruik?', 'Which material is used for the inside of electric wires?'], ['Koper', 'Copper'], [['Rubber', 'Rubber'], ['Hout', 'Wood'], ['Glas', 'Glass']], ['Koper is ’n goeie geleier.', 'Copper is a good conductor.']),
      A(1, ['Wat verander ’n gloeilamp elektriese energie in?', 'What does a bulb change electrical energy into?'], ['Lig (en bietjie hitte)', 'Light (and some heat)'], [['Klank', 'Sound'], ['Beweging', 'Movement'], ['Water', 'Water']], ['Die draadjie binne word warm en gee lig.', 'The little wire inside gets hot and gives light.']),

      A(2, ['Wat doen ’n weerstand?', 'What does a resistor do?'], ['Beperk die stroom', 'Limits the current'], [['Maak die stroom groter', 'Makes the current bigger'], ['Gee energie', 'Provides energy'], ['Maak lig', 'Makes light']], ['Dit maak dit moeiliker vir stroom om te vloei.', 'It makes it harder for current to flow.']),
      A(2, ['By ’n serieskakeling is daar:', 'In a series circuit there is:'], ['Net een pad vir die stroom', 'Only one path for the current'], [['Twee paaie', 'Two paths'], ['Geen pad nie', 'No path'], ['’n Pad vir elke gloeilamp', 'A path for each bulb']], ['Die komponente is een ná die ander gekoppel.', 'The components are connected one after the other.']),
      A(2, ['Een gloeilamp in ’n serieskakeling brand deur. Wat gebeur met die ander?', 'One bulb in a series circuit burns out. What happens to the others?'], ['Hulle gaan almal uit', 'They all go out'], [['Hulle brand helderder', 'They glow brighter'], ['Hulle bly dieselfde', 'They stay the same'], ['Net een gaan uit', 'Only one goes out']], ['Die lus is gebreek.', 'The loop is broken.']),
      A(2, ['Een gloeilamp in ’n parallelskakeling brand deur. Wat gebeur met die ander?', 'One bulb in a parallel circuit burns out. What happens to the others?'], ['Hulle bly aan', 'They stay on'], [['Hulle gaan almal uit', 'They all go out'], ['Hulle word dowwer', 'They become dimmer'], ['Hulle ontplof', 'They explode']], ['Hulle eie takke is nog heel.', 'Their own branches are still complete.']),
      A(2, ['In watter eenheid word spanning gemeet?', 'In which unit is voltage measured?'], ['Volt', 'Volts'], [['Ampère', 'Amperes'], ['Ohm', 'Ohms'], ['Watt-liter', 'Watt-litres']], ['V staan vir volt.', 'V stands for volt.']),
      A(2, ['Hoe is jou huis se ligte gekoppel?', 'How are your home’s lights connected?'], ['In parallel', 'In parallel'], [['In serie', 'In series'], ['Glad nie', 'Not at all'], ['Met batterye alleen', 'With batteries only']], ['Dan werk elke lig onafhanklik.', 'Then each light works independently.']),

      A(3, ['Twee gloeilampe is in serie aan een battery. Hoe brand hulle in vergelyking met een gloeilamp alleen?', 'Two bulbs are in series with one battery. How do they glow compared with one bulb alone?'], ['Dowwer', 'Dimmer'], [['Helderder', 'Brighter'], ['Dieselfde', 'The same'], ['Hulle brand glad nie', 'They do not glow at all']], ['Die battery se energie word tussen twee gedeel.', 'The battery’s energy is shared between two.']),
      A(3, ['Twee gloeilampe is in parallel aan een battery. Hoe brand hulle?', 'Two bulbs are in parallel with one battery. How do they glow?'], ['Elkeen so helder soos een alleen', 'Each as bright as one alone'], [['Dowwer as een alleen', 'Dimmer than one alone'], ['Helderder as een alleen', 'Brighter than one alone'], ['Net een brand', 'Only one glows']], ['Elke tak kry die volle spanning.', 'Each branch gets the full voltage.']),
      A(3, ['Waarom word die battery vinniger leeg met parallelle gloeilampe?', 'Why does the battery drain faster with parallel bulbs?'], ['Daar vloei meer totale stroom', 'More total current flows'], [['Die gloeilampe is swaarder', 'The bulbs are heavier'], ['Parallelle drade is langer', 'Parallel wires are longer'], ['Die skakelaar lek', 'The switch leaks']], ['Elke tak trek sy eie stroom.', 'Each branch draws its own current.']),
      A(3, ['Wat is die gevaar van ’n muurprop?', 'What is the danger of a wall socket?'], ['Dit het 230 V en kan dodelik wees', 'It has 230 V and can be deadly'], [['Dit het 1,5 V en kan jou knyp', 'It has 1.5 V and can pinch you'], ['Dit gee net lig', 'It only gives light'], ['Dit is koud', 'It is cold']], ['Veel meer as ’n batterystel.', 'Far more than a battery.']),
      A(3, ['Wat doen ’n sekering?', 'What does a fuse do?'], ['Breek die stroombaan as te veel stroom vloei', 'Breaks the circuit if too much current flows'], [['Vermeerder die stroom', 'Increases the current'], ['Maak lig', 'Makes light'], ['Hou die battery vol', 'Keeps the battery full']], ['Dit is ’n veiligheidskakelaar wat smelt of afskakel.', 'It is a safety link that melts or switches off.']),
      A(3, ['Wat gebeur as jy ’n tweede battery in serie byvoeg?', 'What happens if you add a second battery in series?'], ['Die spanning is groter en die gloeilamp brand helderder', 'The voltage is higher and the bulb glows brighter'], [['Die spanning is kleiner', 'The voltage is lower'], ['Die gloeilamp gaan uit', 'The bulb goes out'], ['Niks verander nie', 'Nothing changes']], ['Spannings tel by mekaar op, bv. 1,5 V + 1,5 V = 3 V.', 'Voltages add up, e.g. 1.5 V + 1.5 V = 3 V.']),

      A(4, ['Jy wil ’n skakelaar hê wat net een van twee gloeilampe aanskakel, terwyl die ander aan bly. Hoe moet jy dit bedraad?', 'You want a switch that turns off only one of two bulbs while the other stays on. How must you wire it?'], ['In parallel, met die skakelaar in een tak', 'In parallel, with the switch in one branch'], [['In serie met een skakelaar', 'In series with one switch'], ['Sonder ’n battery', 'Without a battery'], ['Met twee skakelaars in serie', 'With two switches in series']], ['’n Skakelaar in een tak beheer net daardie tak.', 'A switch in one branch controls only that branch.']),
      A(4, ['Drie 1,5 V-batterye in serie. Hoeveel volt gee hulle saam?', 'Three 1.5 V batteries in series. How many volts do they give together?'], ['4,5 V', '4.5 V'], [['1,5 V', '1.5 V'], ['3 V', '3 V'], ['0,5 V', '0.5 V']], ['3 × 1,5 = 4,5.', '3 × 1.5 = 4.5.']),
      A(4, ['Jy het ’n stroombaan met ’n battery, ’n skakelaar en ’n gloeilamp. Dit brand nie al is die skakelaar toe. Wat is die waarskynlikste oorsaak?', 'You have a circuit with a battery, a switch and a bulb. It does not glow even though the switch is closed. What is the most likely cause?'], ['’n Los draad of ’n stukkende gloeilamp breek die lus', 'A loose wire or a broken bulb breaks the loop'], [['Die elektrisiteit is te sterk', 'The electricity is too strong'], ['Die skakelaar is te groot', 'The switch is too big'], ['Gloeilampe werk net oordag', 'Bulbs work only in the day']], ['Elke breuk in die lus stop die stroom.', 'Any break in the loop stops the current.']),
      A(4, ['’n Reeks fees-ligte in serie het 20 gloeilampe. Een brand deur en almal gaan uit. Hoe kan ’n mens die stukkende een vind?', 'A string of party lights in series has 20 bulbs. One burns out and all go out. How can you find the broken one?'], ['Vervang elke gloeilamp om die beurt met ’n goeie een totdat dit aangaan', 'Replace each bulb in turn with a good one until it lights'], [['Toets net die battery', 'Test only the battery'], ['Voeg nog 20 gloeilampe by', 'Add 20 more bulbs'], ['Sit die skakelaar af', 'Turn the switch off']], ['Net die stukkende een breek die lus.', 'Only the broken one breaks the loop.']),
      A(4, ['Waarom is die lig in jou huis nie in serie gekoppel nie?', 'Why are the lights in your house not connected in series?'], ['Een stukkende gloeilamp sou al die ligte laat uitgaan', 'One broken bulb would make all the lights go out'], [['Serie gebruik meer elektrisiteit', 'Series uses more electricity'], ['Drade is te kort', 'Wires are too short'], ['Skakelaars werk nie in serie nie', 'Switches do not work in series']], ['Parallel laat elke lig onafhanklik werk.', 'Parallel lets each light work independently.']),

      A(5, ['’n Battery van 6 V dryf drie identiese gloeilampe in serie. Hoeveel volt kry elkeen ongeveer?', 'A 6 V battery drives three identical bulbs in series. About how many volts does each get?'], ['2 V', '2 V'], [['6 V', '6 V'], ['18 V', '18 V'], ['3 V', '3 V']], ['6 ÷ 3 = 2. Spanning word gelykop gedeel tussen identiese gloeilampe in serie.', '6 ÷ 3 = 2. The voltage is shared equally between identical bulbs in series.']),
      A(5, ['Dieselfde battery dryf dieselfde drie gloeilampe in parallel. Hoeveel volt kry elkeen?', 'The same battery drives the same three bulbs in parallel. How many volts does each get?'], ['6 V', '6 V'], [['2 V', '2 V'], ['3 V', '3 V'], ['18 V', '18 V']], ['Elke tak is direk aan die battery gekoppel.', 'Each branch is connected directly to the battery.']),
      A(5, ['’n Kind sê: "Elektrisiteit raak opgebruik in die gloeilamp." Wat is meer akkuraat?', 'A child says: "Electricity gets used up in the bulb." What is more accurate?'], ['Die stroom vloei deur die gloeilamp en terug; die battery se energie word omgesit in lig en hitte', 'The current flows through the bulb and back; the battery’s energy is changed into light and heat'], [['Die stroom verdwyn in die gloeilamp', 'The current disappears in the bulb'], ['Die gloeilamp maak die stroom', 'The bulb makes the current'], ['Die drade verbruik die stroom', 'The wires use up the current']], ['Die lading gaan in ’n lus rond; dit is energie wat oorgedra word.', 'Charge goes round in a loop; it is energy that is transferred.']),
    ],
  },
];
