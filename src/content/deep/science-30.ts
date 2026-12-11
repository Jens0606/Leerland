// Deep course "science": coverage units for the CAPS Natural Sciences and Technology (Gr 4-6), written after the CAPS audit (docs/coverage/natural-sciences.md).
import { B, type Ask, type Page, type Unit } from './kit';

type P = [string, string];
type H = 1 | 2 | 3 | 4 | 5;
const q = (hard: H, qq: P, a: P, w: [P, P, P], why: P, pic?: string): Ask => ({
  q: B(qq[0], qq[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const pg = (title: P, text: P, o: { pic?: string; diagram?: Page['diagram']; fun?: P } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: B(o.fun[0], o.fun[1]) } : {}),
});
const part = (id: string, x: number, y: number, n: P, i: P) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) });
const S = 'stroke="#333" stroke-width="2"';
const NST = 'Natural Sciences and Technology';
const arrow = (x1: number, y1: number, x2: number, y2: number, c: string) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  const bx = x2 - ux * 16, by = y2 - uy * 16;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="6"/><polygon points="${x2},${y2} ${bx - uy * 11},${by + ux * 11} ${bx + uy * 11},${by - ux * 11}" fill="${c}" ${S} stroke-linejoin="round"/>`;
};

// ---------- 1: solids, liquids and gases around us (Gr 4 T2) ----------
const threeStatesSvg =
  `<rect x="10" y="222" width="380" height="10" rx="3" fill="#d7ccc8" ${S}/>` +
  `<path d="M40 222 L48 164 L80 142 L118 156 L126 222Z" fill="#b0bec5" ${S} stroke-linejoin="round"/><path d="M60 160 L80 150 L100 160" fill="none" stroke="#eceff1" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M162 152 L162 220 L238 220 L238 152Z" fill="#81d4fa"/><line x1="162" y1="152" x2="238" y2="152" stroke="#0277bd" stroke-width="3"/><path d="M160 108 L160 222 L240 222 L240 108" fill="none" ${S} stroke-linejoin="round"/>` +
  `<rect x="282" y="112" width="80" height="110" rx="6" fill="#f3e5f5" ${S}/><rect x="276" y="98" width="92" height="14" rx="4" fill="#9e9e9e" ${S}/>` +
  [[300, 135], [338, 128], [318, 165], [350, 180], [296, 195], [330, 208], [346, 150], [308, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ab47bc"/>`).join('');

const changesSvg =
  `<rect x="26" y="140" width="76" height="76" rx="8" fill="#bbdefb" ${S}/><path d="M38 158 L60 152 M38 176 L52 172" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M168 150 L168 214 L232 214 L232 150Z" fill="#81d4fa" ${S} stroke-linejoin="round"/><line x1="168" y1="164" x2="232" y2="164" stroke="#0277bd" stroke-width="3"/>` +
  `<rect x="294" y="130" width="84" height="88" rx="10" fill="#f8f2fa" stroke="#9e9e9e" stroke-width="2" stroke-dasharray="6 5"/>` +
  [[310, 150], [350, 146], [330, 180], [362, 190], [312, 204], [344, 208]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ab47bc"/>`).join('') +
  arrow(110, 160, 160, 160, '#ef5350') + arrow(240, 160, 288, 160, '#ef5350') + arrow(160, 198, 110, 198, '#42a5f5') + arrow(288, 198, 240, 198, '#42a5f5') +
  arrow(70, 60, 330, 60, '#ef5350') + arrow(330, 262, 70, 262, '#42a5f5');

const U1: Unit = {
  id: 'sci-states-everyday',
  title: B('Vaste stowwe, vloeistowwe en gasse om ons', 'Solids, liquids and gases around us'),
  blurb: B('Hoekom vloei water, bly ’n klip dieselfde en kan lug saamgedruk word?', 'Why does water flow, a stone stay the same and air get squashed?'),
  pic: 'ice',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 2, subject: NST, topic: 'Matter and Materials: Materials around us (solids, liquids, gases, change of state)' }],
  pages: [
    pg(
      ['Drie toestande', 'Three states'],
      [
        'Alles om ons is materie, en materie kom meestal in drie toestande voor.\n\nVaste stowwe, soos ’n klip of ’n houtblok, hou hul eie vorm. Vloeistowwe, soos water of melk, vloei en neem die vorm van die houer aan; die bokant van die vloeistof lê plat. Gasse, soos lug, versprei en vul die hele houer.\n\nOm te weet in watter toestand iets is, vra: hou dit sy vorm, vloei dit, of vul dit die hele ruimte?',
        'Everything around us is matter, and matter mostly comes in three states.\n\nSolids, such as a stone or a block of wood, keep their own shape. Liquids, such as water or milk, flow and take the shape of the container; the top of a liquid lies flat. Gases, such as air, spread out and fill the whole container.\n\nTo tell which state something is in, ask: does it keep its shape, does it flow, or does it fill the whole space?',
      ],
      {
        diagram: {
          svg: threeStatesSvg,
          parts: [
            part('solid', 82, 195, ['Vaste stof', 'Solid'], ['’n Klip hou sy vorm, waar jy dit ook neersit.', 'A stone keeps its shape wherever you put it.']),
            part('liquid', 200, 192, ['Vloeistof', 'Liquid'], ['Water neem die vorm van die beker aan en vloei as jy dit gooi.', 'Water takes the shape of the beaker and flows when you pour it.']),
            part('flat', 200, 152, ['Plat oppervlak', 'Flat surface'], ['Die bokant van ’n vloeistof in ’n houer lê plat.', 'The top of a liquid in a container lies flat.']),
            part('gas', 322, 165, ['Gas', 'Gas'], ['’n Gas vul die hele houer, tot teen die deksel.', 'A gas fills the whole container, right up to the lid.']),
          ],
        },
      },
    ),
    pg(
      ['Gasse kan saamgepers word', 'Gases can be squashed'],
      [
        'Druk jou vinger teen die gat van ’n leë fietspomp toe en druk die handvatsel in. Die lug word kleiner: ’n gas kan saamgepers word. Dis hoekom ’n fietsband met lug “hard” kan word.\n\nVaste stowwe en vloeistowwe kan jy nie maklik saampers nie. ’n Spuit vol water word amper nie kleiner as jy druk nie.\n\nOm ’n ballon op te blaas, druk jy meer lug in ’n klein spasie: die gas vul die ballon en druk teen die rubber.',
        'Close the hole of an empty bicycle pump with your finger and push the handle in. The air gets smaller: a gas can be squashed. That is why a bicycle tyre can become “hard” with air.\n\nSolids and liquids cannot easily be squashed. A syringe full of water hardly gets smaller when you push.\n\nWhen you blow up a balloon, you push more air into a small space: the gas fills the balloon and presses against the rubber.',
      ],
      { pic: 'balloon', fun: ['Die lug in ’n voetbal is saamgepers: daarom is ’n opgepompte bal swaarder as ’n pap een.', 'The air in a soccer ball is squashed: that is why a pumped-up ball is slightly heavier than a flat one.'] },
    ),
    pg(
      ['Verhit en afkoel', 'Heating and cooling'],
      [
        'As jy ’n vaste stof genoeg verhit, word dit ’n vloeistof: dit smelt. Botter smelt in ’n warm pan. Kersvet smelt by die vlam. Sjokolade word sag en vloeibaar in ’n warm motor. IJs word water.\n\nAs jy die vloeistof laat afkoel, word dit weer ’n vaste stof: dit vries of stol. Die kersvet wat langs die kers afloop, word weer hard. Sjokolade bly net ’n sjokolade: dis dieselfde stof, net in ’n ander toestand.\n\nWater vries by 0 °C.',
        'If you heat a solid enough, it becomes a liquid: it melts. Butter melts in a warm pan. Candle wax melts near the flame. Chocolate goes soft and runny in a hot car. Ice becomes water.\n\nIf you let the liquid cool, it becomes a solid again: it freezes or sets. The wax that runs down beside the candle goes hard again. Chocolate is still chocolate: it is the same substance, just in another state.\n\nWater freezes at 0 °C.',
      ],
      { pic: 'chocolate-bar' },
    ),
    pg(
      ['Verdamp en kondenseer', 'Evaporating and condensing'],
      [
        'As ’n vloeistof warm word, word dit ’n gas: dit verdamp. Water kook by 100 °C, maar ’n nat poel droog ook by lae temperature stadig uit, want water verdamp stadig van die oppervlak af. Warm son en wind laat dit vinniger gebeur.\n\nAs ’n gas afkoel, word dit weer ’n vloeistof: dit kondenseer. Die druppels buite teen ’n koue glas is waterdamp uit die lug wat teen die koue glas gekondenseer het.\n\nDie wit “rook” bo ’n kookketel is nie die damp self nie: waterdamp is onsigbaar. Wat jy sien, is piepklein druppeltjies wat in die koel lug gekondenseer het.',
        'When a liquid gets hot, it becomes a gas: it evaporates. Water boils at 100 °C, but a wet puddle also slowly dries out at low temperatures, because water evaporates slowly from the surface. Warm sun and wind make it happen faster.\n\nWhen a gas cools, it becomes a liquid again: it condenses. The drops on the outside of a cold glass are water vapour from the air that condensed on the cold glass.\n\nThe white “smoke” above a boiling kettle is not the vapour itself: water vapour is invisible. What you see are tiny droplets that condensed in the cooler air.',
      ],
      {
        diagram: {
          svg: changesSvg,
          parts: [
            part('melt', 135, 160, ['Smelt', 'Melting'], ['Vaste stof word vloeistof as dit verhit word.', 'A solid becomes a liquid when it is heated.']),
            part('evap', 264, 160, ['Verdamp', 'Evaporating'], ['Vloeistof word gas as dit verhit word.', 'A liquid becomes a gas when it is heated.']),
            part('freeze', 135, 198, ['Vries', 'Freezing'], ['Vloeistof word vaste stof as dit afkoel.', 'A liquid becomes a solid when it cools.']),
            part('cond', 264, 198, ['Kondenseer', 'Condensing'], ['Gas word vloeistof as dit afkoel.', 'A gas becomes a liquid when it cools.']),
            part('heat', 200, 60, ['Hitte in', 'Heat in'], ['Hitte laat deeltjies vinniger beweeg: ys smelt, water verdamp.', 'Heat makes particles move faster: ice melts, water evaporates.']),
          ],
        },
      },
    ),
    pg(
      ['Niks gaan verlore nie', 'Nothing is lost'],
      [
        'Wanneer iets van toestand verander, bly dit dieselfde stof. Ys, water en waterdamp is almal water. Die massa verander ook nie: ’n glas met ys weeg dieselfde nadat die ys gesmelt het (as niks uitdamp nie).\n\nWater is ongewoon: as dit vries, neem dit meer plek in. Dis hoekom ’n volgemaakte bottel water in die vrieskas kan bars.\n\nIn Sutherland in die Karoo is daar in die winter dikwels ryp, en op die Drakensberge val sneeu: water in sy vaste toestand.',
        'When something changes state, it stays the same substance. Ice, water and water vapour are all water. The mass does not change either: a glass with ice weighs the same after the ice has melted (if nothing evaporates).\n\nWater is unusual: when it freezes it takes up more space. That is why a full bottle of water can burst in the freezer.\n\nIn Sutherland in the Karoo there is often frost in winter, and on the Drakensberg snow falls: water in its solid state.',
      ],
      { pic: 'snowflake', fun: ['Sutherland is soms een van die koudste dorpe in Suid-Afrika, met gladde ys op die dakke.', 'Sutherland is sometimes one of the coldest towns in South Africa, with ice on the rooftops.'] },
    ),
  ],
  asks: [
    q(1, ['Watter een hou sy eie vorm?', 'Which one keeps its own shape?'], ['’n Klip', 'A stone'], [['Appelsap', 'Apple juice'], ['Lug', 'Air'], ['Melk', 'Milk']], ['’n Vaste stof hou sy vorm.', 'A solid keeps its shape.']),
    q(1, ['Wat doen ’n vloeistof in ’n houer?', 'What does a liquid do in a container?'], ['Dit neem die vorm van die houer aan', 'It takes the shape of the container'], [['Dit hou sy eie vorm net soos ’n klip', 'It keeps its own shape like a stone'], ['Dit sweef bo die houer in die lug', 'It floats above the container in the air'], ['Dit word altyd in ’n bal gedruk', 'It is always pressed into a ball']], ['Vloeistowwe vloei.', 'Liquids flow.']),
    q(1, ['Watter toestand kan jy maklik saampers?', 'Which state can you squash easily?'], ['Gas', 'Gas'], [['Vaste stof', 'Solid'], ['Vloeistof', 'Liquid'], ['Ys', 'Ice']], ['’n Gas, soos lug, word kleiner as jy druk.', 'A gas, like air, gets smaller when you push.']),
    q(1, ['Wat gebeur met botter in ’n warm pan?', 'What happens to butter in a warm pan?'], ['Dit smelt', 'It melts'], [['Dit vries', 'It freezes'], ['Dit kondenseer', 'It condenses'], ['Dit word ’n klip', 'It becomes a stone']], ['Hitte maak ’n vaste stof ’n vloeistof.', 'Heat makes a solid a liquid.']),
    q(2, ['Wat is die naam as ’n vloeistof ’n gas word?', 'What is it called when a liquid becomes a gas?'], ['Verdamp', 'Evaporating'], [['Smelt', 'Solidifying'], ['Vries', 'Freezing'], ['Kondenseer', 'Condensing']], ['Vloeistof na gas is verdamping.', 'Liquid to gas is evaporation.']),
    q(2, ['Wat is die naam as ’n gas ’n vloeistof word?', 'What is it called when a gas becomes a liquid?'], ['Kondenseer', 'Condensing'], [['Verdamp', 'Evaporating'], ['Verdamping', 'Melting'], ['Kook', 'Boiling']], ['Afkoel van ’n gas lei tot kondensasie.', 'Cooling a gas leads to condensation.']),
    q(2, ['Water in die vrieskas word ys. Watter verandering is dit?', 'Water in the freezer becomes ice. Which change is it?'], ['Vloeistof word vaste stof', 'Liquid becomes solid'], [['Gas word weer ’n vloeistof', 'A gas becomes a liquid'], ['Vaste stof word gas', 'Solid becomes gas'], ['Vloeistof word gas', 'Liquid becomes gas']], ['Dit is vries.', 'It is freezing.']),
    q(2, ['Watter een is ’n gas?', 'Which one is a gas?'], ['Die suurstof in die lug', 'The oxygen in the air'], [['Die water in ’n dam', 'The water in a dam'], ['Die sout in ’n groot sak', 'The salt in a big packet'], ['Die klei in ’n pot', 'The clay in a pot']], ['Suurstof is ’n gas.', 'Oxygen is a gas.']),
    q(2, ['Sjokolade lê in ’n warm motor en word vloeibaar. Wat het gebeur?', 'Chocolate lies in a hot car and goes runny. What happened?'], ['Hitte het dit laat smelt', 'The heat made it melt'], [['Die koue het dit laat vries', 'The cold made it freeze'], ['Dit het gekondenseer uit die lug', 'It condensed out of the air'], ['Dit het in ’n gas verander', 'It turned into a gas']], ['Verhitting laat ’n vaste stof smelt.', 'Heating makes a solid melt.']),
    q(2, ['Wat is wáár van ’n pomp se lug as jy die handvatsel indruk?', 'What is true of the air in a pump when you push the handle in?'], ['Dit word saamgepers', 'It gets squashed'], [['Dit word ’n vaste stof', 'It becomes a solid'], ['Dit verdwyn heeltemal', 'It disappears completely'], ['Dit word water', 'It becomes water']], ['Gasse kan saamgepers word.', 'Gases can be squashed.']),
    q(3, ['Nat wasgoed droog op ’n winderige dag. Waarheen gaan die water?', 'Wet washing dries on a windy day. Where does the water go?'], ['Dit verdamp en word waterdamp in die lug', 'It evaporates and becomes water vapour in the air'], [['Dit trek in die wasgoed en bly daar vir altyd', 'It sinks into the washing and stays there for good'], ['Dit vries in die wind en val af as ys', 'It freezes in the wind and falls off as ice'], ['Dit word klein klippies in die gras', 'It turns into tiny stones in the grass']], ['Die water verlaat die doek as gas.', 'The water leaves the cloth as a gas.']),
    q(3, ['Hoekom word die buitekant van ’n koue glas koeldrank nat?', 'Why does the outside of a cold glass of cooldrink get wet?'], ['Waterdamp uit die lug kondenseer teen die koue glas', 'Water vapour from the air condenses on the cold glass'], [['Die koeldrank sypel stadig deur piepklein gaatjies in die glas', 'The cooldrink seeps slowly through tiny holes in the glass'], ['Die glas maak self water as dit koud word', 'The glass makes water itself when it gets cold'], ['Ys in die glas verdamp teen die kante vas', 'Ice in the glass evaporates against the sides']], ['Koue oppervlakke laat waterdamp kondenseer.', 'Cold surfaces make water vapour condense.']),
    q(3, ['Kersvet smelt en loop af. Wat gebeur as dit afkoel?', 'Candle wax melts and runs down. What happens when it cools?'], ['Dit word weer hard', 'It goes hard again'], [['Dit word ’n gas en verdwyn', 'It turns into a gas and vanishes'], ['Dit bly vir altyd vloeibaar', 'It stays liquid for ever'], ['Dit word water', 'It becomes water']], ['Afkoel laat ’n vloeistof stol.', 'Cooling makes a liquid set.']),
    q(3, ['Dit vloei en het ’n plat bokant, maar jy kan dit nie in ’n kleiner spasie druk nie. Wat is dit?', 'It flows and has a flat top, but you cannot squash it into a smaller space. What is it?'], ['’n Vloeistof', 'A liquid'], [['’n Gas', 'A kind of gas'], ['’n Vaste stof', 'A solid'], ['’n Wolk', 'A cloud']], ['Vloeistowwe vloei en word amper nie kleiner nie.', 'Liquids flow and hardly get smaller.']),
    q(3, ['Watter een is NIE ’n verandering van toestand nie?', 'Which one is NOT a change of state?'], ['’n Ysblokkie in twee sny', 'Cutting an ice cube in two'], [['Ys wat in ’n glas smelt', 'Ice melting in a glass'], ['Water wat in ’n ketel kook', 'Water boiling in a hot kettle'], ['Dou wat op gras vorm', 'Dew forming on grass']], ['By sny verander die toestand nie.', 'When you cut it, the state does not change.']),
    q(3, ['’n Spuit vol water kan nie saamgepers word nie, maar ’n spuit vol lug wel. Wat wys dit?', 'A syringe full of water cannot be squashed, but a syringe full of air can. What does this show?'], ['Gasse kan saamgepers word, vloeistowwe amper nie', 'Gases can be squashed, liquids hardly'], [['Water is ’n gas wat net ’n bietjie swaarder is as lug', 'Water is a gas that is a little heavy'], ['Lug is ’n vloeistof wat vinniger vloei', 'Air is a liquid that flows faster'], ['Al die stowwe kan ewe maklik saamgepers word', 'All substances can be squashed equally easily']], ['Dit is ’n verskil tussen gasse en vloeistowwe.', 'It is a difference between gases and liquids.']),
    q(3, ['’n Bottel vol water bars in die vrieskas. Hoekom?', 'A full bottle of water bursts in the freezer. Why?'], ['Water neem meer plek in as dit vries', 'Water takes up more space when it freezes'], [['Water word ’n gas en druk teen die dop', 'Water becomes a gas and pushes against the lid'], ['Die kou maak die bottel te groot', 'The cold makes the bottle too big'], ['Water word ligter en dryf teen die dop op', 'Water gets lighter and floats up against the lid']], ['Ys neem meer plek in as water.', 'Ice takes up more space than water.']),
    q(4, ['’n Glas met ys weeg 300 g en word met ’n deksel toe gemaak. Hoeveel weeg dit nadat die ys gesmelt het?', 'A glass with ice weighs 300 g and is covered with a lid. How much does it weigh after the ice has melted?'], ['300 g', '300 g'], [['270 g', '270 g'], ['330 g', '330 g'], ['0 g', '0 g']], ['Smelt verander nie die massa nie.', 'Melting does not change the mass.']),
    q(4, ['Die kamer is 40 °C. Ys smelt by 0 °C, botter by ongeveer 30 °C en kersvet by ongeveer 60 °C. Watter een bly vas?', 'The room is 40 °C. Ice melts at 0 °C, butter at about 30 °C and candle wax at about 60 °C. Which one stays solid?'], ['Die kersvet', 'The candle wax'], [['Die botter', 'The butter'], ['Die ys', 'The ice'], ['Almal bly vas', 'All of them stay solid']], ['40 °C is bokant 0 en 30, maar onder 60.', '40 °C is above 0 and 30, but below 60.']),
    q(4, ['Wat is die wit “wolk” wat jy bo ’n kookketel sien?', 'What is the white “cloud” you see above a boiling kettle?'], ['Piepklein druppeltjies water wat gekondenseer het', 'Tiny droplets of water that have condensed'], [['Onsigbare waterdamp wat nie gekondenseer het nie', 'Invisible water vapour that has not condensed'], ['Rook van die ketel wat so warm geword het dat dit brand', 'Smoke from the burning kettle'], ['Sout wat uit die water kom', 'Salt coming out of the water']], ['Waterdamp self is onsigbaar.', 'Water vapour itself is invisible.']),
    q(4, ['’n Poel droog vinniger in warm son en wind as in koel skadu. Hoekom?', 'A puddle dries faster in warm sun and wind than in cool shade. Why?'], ['Hitte en bewegende lug laat water vinniger verdamp', 'Heat and moving air make water evaporate faster'], [['Die son maak die water ’n vaste stof', 'The sun turns the water into a solid'], ['Wind verander al die water stadig in fyn droë sand', 'Wind slowly changes all the water into fine dry sand'], ['Die skadu laat water skielik kook', 'The shade makes water suddenly boil']], ['Meer hitte en wind beteken vinniger verdamping.', 'More heat and wind means faster evaporation.']),
    q(4, ['’n Sak ys lê in die son. Daarna is daar water en druppels teen die binnekant van die sak. Watter veranderings het plaasgevind?', 'A bag of ice lies in the sun. Later there is water and drops on the inside of the bag. Which changes took place?'], ['Smelt, verdamp en dan kondenseer', 'Melting, evaporating and then condensing'], [['Vries, verdamp en dan smelt', 'Freezing, evaporating and then melting'], ['Kondenseer, vries en dan verdamp', 'Condensing, freezing and then evaporating'], ['Net smelt, niks anders', 'Only melting, nothing else']], ['Die druppels is gekondenseerde waterdamp.', 'The drops are condensed water vapour.']),
    q(5, ['200 g water word in ’n vrieskas ys. Wat is die ys se massa?', '200 g of water becomes ice in a freezer. What is the mass of the ice?'], ['200 g', '200 g'], [['Minder as 200 g omdat dit hard is', 'Less than 200 g because it is hard'], ['Meer as 200 g omdat dit meer plek in neem', 'More than 200 g because it takes up more space'], ['Dit kan nie bepaal word nie', 'It cannot be worked out']], ['Die massa bly dieselfde; net die volume verander.', 'The mass stays the same; only the volume changes.']),
    q(5, ['Sipho sê water word net ’n gas by 100 °C. Watter feit wys hy is verkeerd?', 'Sipho says water only becomes a gas at 100 °C. Which fact shows he is wrong?', ], ['Wasgoed op ’n lyn droog by 25 °C', 'Washing on a line dries at 25 °C'], [['Ys smelt sodra dit warmer as 0 °C word', 'Ice melts when it gets above 0 °C'], ['Water vries in die vrieskas', 'Water freezes in the freezer'], ['Stoom bo ’n ketel is wit', 'Steam above a kettle is white']], ['Verdamping gebeur ook onder kookpunt, maar stadiger.', 'Evaporation also happens below boiling point, but more slowly.']),
    q(5, ['Sjokolade smelt in die son en word in die yskas weer hard. Watter stelling is reg?', 'Chocolate melts in the sun and goes hard again in the fridge. Which statement is right?'], ['Dit is dieselfde sjokolade: net sy toestand het verander', 'It is the same chocolate: only its state changed'], [['Dit is nou ’n heeltemal nuwe stof met ander eienskappe as voorheen', 'It is now a new substance with different properties'], ['Die massa het verander omdat dit smelt', 'The mass has changed because it melted'], ['Dit kan nie weer hard word nie', 'It cannot go hard again']], ['Verandering van toestand is omkeerbaar en maak geen nuwe stof nie.', 'A change of state is reversible and makes no new substance.']),
  ],
};

// ---------- 2: the particle model in pictures (Gr 6 T2) ----------
const dots = (pts: number[][], r: number, fill: string) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#333" stroke-width="1.5"/>`).join('');
const box = (x: number, y: number, fill: string) => `<rect x="${x}" y="${y}" width="112" height="124" rx="6" fill="${fill}" ${S}/>`;
const solidPts = (x0: number, y0: number) => Array.from({ length: 12 }, (_, i) => [x0 + 28 + (i % 4) * 21, y0 + 66 + Math.floor(i / 4) * 21]);
const liquidPts = (x0: number, y0: number) => [[20, 108], [42, 106], [63, 110], [83, 107], [100, 109], [30, 89], [52, 87], [74, 90], [95, 88], [22, 70], [46, 68], [70, 71]].map(([x, y]) => [x0 + x, y0 + y]);
const gasPts = (x0: number, y0: number) => [[18, 18], [52, 24], [88, 16], [30, 52], [66, 50], [100, 46], [16, 86], [50, 84], [86, 80], [30, 112], [68, 108], [102, 108]].map(([x, y]) => [x0 + x, y0 + y]);
const particleSvg =
  box(14, 90, '#e3f2fd') + dots(solidPts(14, 90), 10, '#42a5f5') +
  box(144, 90, '#e3f2fd') + dots(liquidPts(144, 90), 10, '#42a5f5') +
  box(274, 90, '#e3f2fd') + dots(gasPts(274, 90), 10, '#42a5f5');

const cell = (c: number, r: number) => [44 + c * 14 + Math.sin(c * 7 + r * 3) * 2.4, 110 + r * 14 + Math.cos(c * 5 + r * 4) * 2.4];
const allCells = Array.from({ length: 81 }, (_, i) => [i % 9, Math.floor(i / 9)]);
const clumped = new Set(['3,6', '4,6', '5,6', '3,7', '4,7', '5,7', '3,8', '4,8', '5,8']);
const spread = new Set(['1,1', '6,0', '3,2', '8,3', '0,4', '5,5', '2,7', '7,7', '4,8']);
const sugarBeaker = (dx: number, set: Set<string>) =>
  dots(allCells.filter(([c, r]) => !set.has(`${c},${r}`)).map(([c, r]) => { const [x, y] = cell(c, r); return [x + dx, y]; }), 6, '#90caf9') +
  dots(allCells.filter(([c, r]) => set.has(`${c},${r}`)).map(([c, r]) => { const [x, y] = cell(c, r); return [x + dx, y]; }), 6, '#ff9800');
const dissolveSvg =
  `<path d="M${30} 96 L${30} 244 L${170} 244 L${170} 96" fill="none" ${S} stroke-linejoin="round"/><path d="M${230} 96 L${230} 244 L${370} 244 L${370} 96" fill="none" ${S} stroke-linejoin="round"/>` +
  sugarBeaker(0, clumped) + sugarBeaker(196, spread) + arrow(176, 170, 226, 170, '#78909c');

const U2: Unit = {
  id: 'sci-particle-pictures',
  title: B('Deeltjies in prentjies', 'The particle model in pictures'),
  blurb: B('Teken en lees hoe die deeltjies van ’n vaste stof, vloeistof en gas lyk.', 'Draw and read how the particles of a solid, liquid and gas look.'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 2, subject: NST, topic: 'Matter and Materials: Solids, liquids and gases (particles)' }, { grade: 6, term: 2, subject: NST, topic: 'Matter and Materials: Solutions as special mixtures (dissolved particles)' }],
  pages: [
    pg(
      ['Alles is van deeltjies gemaak', 'Everything is made of particles'],
      [
        'Alle materie bestaan uit baie klein deeltjies, te klein om te sien, selfs met ’n skoolmikroskoop. In ’n knypie sout is daar miljarde.\n\nOm dit te verduidelik, teken ons die deeltjies as sirkels. Dis ’n model: ’n eenvoudige prentjie wat help om te verduidelik hoe stowwe hulle gedra.\n\nDie reël vir ’n goeie tekening: gebruik ewe groot sirkels, en gebruik ewe veel sirkels wanneer jy dieselfde stof in ’n ander toestand teken. Die deeltjies self verander nie van grootte of getal nie: net hul rangskikking en beweging.',
        'All matter is made of very small particles, too small to see, even with a school microscope. A pinch of salt holds billions.\n\nTo explain this, we draw the particles as circles. This is a model: a simple picture that helps to explain how substances behave.\n\nThe rule for a good drawing: use equal-sized circles, and use an equal number of circles when you draw the same substance in a different state. The particles themselves do not change in size or number: only their arrangement and movement.',
      ],
      { pic: 'microscope' },
    ),
    pg(
      ['Vas, vloeibaar en gas', 'Solid, liquid and gas'],
      [
        'In ’n vaste stof lê die deeltjies styf teen mekaar in ’n vaste patroon, in ordelike rye. Hulle kan nie rondbeweeg nie; hulle vibreer net op hul plek.\n\nIn ’n vloeistof raak die deeltjies ook aan mekaar, maar daar is geen vaste patroon nie. Hulle beweeg om en verby mekaar.\n\nIn ’n gas is die deeltjies ver uitmekaar en beweeg in alle rigtings. Daar is ’n groot leë spasie tussen hulle.\n\nKyk na die prent: in elke houer is daar 12 deeltjies van dieselfde grootte.',
        'In a solid the particles lie tightly against each other in a fixed pattern, in neat rows. They cannot move around; they only vibrate in place.\n\nIn a liquid the particles also touch each other, but there is no fixed pattern. They move around and past one another.\n\nIn a gas the particles are far apart and move in all directions. There is a lot of empty space between them.\n\nLook at the picture: each box holds 12 particles of the same size.',
      ],
      {
        diagram: {
          svg: particleSvg,
          parts: [
            part('solid', 64, 180, ['Vaste stof', 'Solid'], ['Deeltjies in rye, styf teen mekaar; hulle vibreer op hul plek.', 'Particles in rows, tight against each other; they vibrate in place.']),
            part('liquid', 194, 200, ['Vloeistof', 'Liquid'], ['Deeltjies raak aan mekaar maar het geen patroon nie; hulle gly verby mekaar.', 'Particles touch but have no pattern; they slide past each other.']),
            part('gas', 374, 136, ['Gas', 'Gas'], ['Deeltjies ver uitmekaar, beweeg in alle rigtings.', 'Particles far apart, moving in all directions.']),
            part('gap', 322, 166, ['Leë spasie', 'Empty space'], ['Tussen gasdeeltjies is net leë spasie, dis hoekom ’n gas saamgepers kan word.', 'Between gas particles there is only empty space, which is why a gas can be squashed.']),
          ],
        },
      },
    ),
    pg(
      ['Wat die model verduidelik', 'What the model explains'],
      [
        'Hoekom hou ’n vaste stof sy vorm? Want die deeltjies is in plek vasgehou. Hoekom vloei water? Want die deeltjies kan verby mekaar gly. Hoekom vul ’n gas die hele houer? Want die deeltjies beweeg weg van mekaar in alle rigtings tot hulle teen die kante is.\n\nHoekom kan ’n gas saamgepers word? Daar is leë spasie tussen die deeltjies. By ’n vloeistof of vaste stof raak die deeltjies reeds aan mekaar en is daar amper geen spasie nie.\n\nDis ook hoekom jy ’n braai in die tuin kan ruik: die gasdeeltjies van die rook beweeg en meng met die lug.',
        'Why does a solid keep its shape? Because its particles are held in place. Why does water flow? Because its particles can slide past each other. Why does a gas fill the whole container? Because its particles move away from each other in all directions until they reach the sides.\n\nWhy can a gas be squashed? There is empty space between its particles. In a liquid or solid the particles already touch and there is hardly any space.\n\nThis is also why you can smell a braai in the garden: the gas particles of the smoke move and mix with the air.',
      ],
      { pic: 'cooking' },
    ),
    pg(
      ['Verandering van toestand', 'Changing state'],
      [
        'As jy ’n vaste stof verhit, vibreer die deeltjies harder. Uiteindelik breek hulle uit hul plekke en die stof smelt. As jy die vloeistof verder verhit, beweeg die deeltjies so vinnig dat hulle van mekaar wegvlieg: dit verdamp.\n\nAs ’n gas afkoel, vertraag die deeltjies en kom nader aan mekaar: dit kondenseer. As ’n vloeistof verder afkoel, sluit die deeltjies in ’n patroon vas: dit vries.\n\nTeken jy ys en water, gebruik dieselfde getal sirkels van dieselfde grootte: net die rangskikking is anders.',
        'When you heat a solid, its particles vibrate harder. At last they break out of their places and the substance melts. If you heat the liquid further, the particles move so fast that they fly away from each other: it evaporates.\n\nWhen a gas cools, its particles slow down and come closer together: it condenses. When a liquid cools further, the particles lock into a pattern: it freezes.\n\nIf you draw ice and water, use the same number of circles of the same size: only the arrangement is different.',
      ],
      { pic: 'thermometer' },
    ),
    pg(
      ['Oplos in prentjies', 'Dissolving in pictures'],
      [
        'Wat gebeur as suiker in water oplos? Die suikerdeeltjies breek los van mekaar en versprei tussen die waterdeeltjies, in die spasies tussen hulle. Dis hoekom jy nie meer die suiker kan sien nie en die tee oral soet smaak.\n\nDie suiker het nie verdwyn nie: al die deeltjies is nog daar. Daarom bly die massa dieselfde, en kan jy die suiker terugkry deur die water te laat verdamp.\n\nSand los nie op nie: sy deeltjies bly aanmekaar vas en sak bo-op die bodem.',
        'What happens when sugar dissolves in water? The sugar particles break loose from each other and spread out between the water particles, into the spaces between them. That is why you can no longer see the sugar and the tea tastes sweet everywhere.\n\nThe sugar has not disappeared: all the particles are still there. That is why the mass stays the same, and you can get the sugar back by letting the water evaporate.\n\nSand does not dissolve: its particles stay together and sink to the bottom.',
      ],
      {
        diagram: {
          svg: dissolveSvg,
          parts: [
            part('before', 100, 214, ['Voor oplos', 'Before dissolving'], ['Die oranje suikerdeeltjies sit in ’n groep aan mekaar.', 'The orange sugar particles sit together in a clump.']),
            part('after', 300, 150, ['Na oplos', 'After dissolving'], ['Dieselfde 9 suikerdeeltjies is nou tussen die water versprei.', 'The same 9 sugar particles are now spread among the water.']),
            part('water', 66, 130, ['Waterdeeltjies', 'Water particles'], ['Die blou deeltjies is water.', 'The blue particles are water.']),
            part('sugar', 268, 124, ['Suikerdeeltjie', 'Sugar particle'], ['’n Oranje sirkel is een suikerdeeltjie.', 'An orange circle is one sugar particle.']),
          ],
        },
        fun: ['Daar is meer waterdeeltjies in een druppel water as sandkorrels op al die strande van die aarde saam.', 'There are more water particles in one drop of water than grains of sand on all the beaches of the Earth together.'],
      },
    ),
  ],
  asks: [
    q(1, ['Waaruit is alle materie gemaak?', 'What is all matter made of?'], ['Baie klein deeltjies', 'Very small particles'], [['Net lug en water', 'Only air and water'], ['Net warm en koue stowwe', 'Only hot and cold substances'], ['Blokkies wat groter word', 'Blocks that grow bigger']], ['Alles bestaan uit deeltjies.', 'Everything is made of particles.']),
    q(1, ['Hoe lê die deeltjies in ’n vaste stof?', 'How do the particles lie in a solid?'], ['Styf teen mekaar in ’n vaste patroon', 'Tight against each other in a fixed pattern'], [['Ver van mekaar af en beweeg in alle rigtings rond', 'Far apart and moving about in all directions'], ['Los verby mekaar wat vloei', 'Loosely past one another, flowing'], ['Een bo-op die ander soos ’n berg', 'One on top of the other like a mountain']], ['Vaste stof = vaste patroon.', 'Solid = fixed pattern.']),
    q(1, ['Hoe is die deeltjies van ’n gas?', 'What are the particles of a gas like?'], ['Ver uitmekaar en beweeg in alle rigtings', 'Far apart and moving in all directions'], [['In netjiese rye, styf teen mekaar gepak soos blokke', 'In neat rows, tightly packed against each other'], ['Vas op een plek in ’n blok', 'Fixed in one place in a block'], ['Almal in ’n hopie op die bodem', 'All in a heap at the bottom']], ['’n Gas het baie leë spasie.', 'A gas has a lot of empty space.']),
    q(1, ['Watter toestand se deeltjies gly verby mekaar?', 'The particles of which state slide past each other?'], ['Vloeistof', 'Liquid'], [['Vaste stof', 'Solid'], ['Gas', 'Gas'], ['Geen een nie', 'None of them']], ['Dit laat ’n vloeistof vloei.', 'This lets a liquid flow.']),
    q(2, ['’n Prentjie wys sirkels wat in netjiese rye aanmekaar raak. Watter toestand is dit?', 'A picture shows circles touching in neat rows. Which state is it?'], ['Vaste stof', 'Solid'], [['Vloeistof', 'Liquid'], ['Gas', 'Gas'], ['Dit kan nie gesê word nie', 'It cannot be told']], ['Rye en aanraking beteken vaste stof.', 'Rows and touching mean a solid.']),
    q(2, ['’n Prentjie wys 12 sirkels, wyd verspreid met baie leë spasie. Watter toestand is dit?', 'A picture shows 12 circles, widely scattered with a lot of empty space. Which state is it?'], ['Gas', 'Gas'], [['Vaste stof', 'Solid'], ['Vloeistof', 'Liquid'], ['Mengsel', 'Mixture']], ['Groot spasies beteken gas.', 'Big spaces mean a gas.']),
    q(2, ['Wat doen die deeltjies van ’n vaste stof?', 'What do the particles of a solid do?'], ['Hulle vibreer op hul plek', 'They vibrate in place'], [['Hulle vlieg rond soos stof in ’n kamer', 'They fly around like dust in a room'], ['Hulle bly heeltemal stil', 'They stay completely still'], ['Hulle gly verby mekaar', 'They slide past each other']], ['Hulle beweeg nie weg nie.', 'They do not move away.']),
    q(2, ['Water vries tot ys. Hoeveel deeltjies is daar in die ys, in vergelyking met die water?', 'Water freezes into ice. How many particles are in the ice, compared with the water?'], ['Dieselfde getal', 'The same number'], [['Minder', 'Fewer'], ['Meer', 'More'], ['Geen, want ys het geen deeltjies nie', 'None, because ice has no particles']], ['Net die rangskikking verander.', 'Only the arrangement changes.']),
    q(2, ['Hoekom kan ’n gas saamgepers word?', 'Why can a gas be squashed?'], ['Daar is leë spasie tussen die deeltjies', 'There is empty space between the particles'], [['Die deeltjies is baie sag', 'The particles are very soft'], ['Die deeltjies kan tot niks krimp as jy hulle druk', 'The particles can shrink to nothing when pressed'], ['Die deeltjies is aan mekaar vas', 'The particles are stuck to each other']], ['Die deeltjies kan nader aan mekaar kom.', 'The particles can come closer together.']),
    q(2, ['Suiker los in tee op. Waar is die suikerdeeltjies nou?', 'Sugar dissolves in tea. Where are the sugar particles now?'], ['Versprei tussen die waterdeeltjies', 'Spread out between the water particles'], [['Verdwyn heeltemal, asof hulle nooit bestaan het nie', 'Gone completely, as if they never existed'], ['Verander in waterdeeltjies', 'Changed into water particles'], ['Op die bodem van die koppie', 'At the bottom of the cup']], ['Hulle is nog daar, net versprei.', 'They are still there, just spread out.']),
    q(3, ['Hoe verskil ’n tekening van ys van een van water (elk 12 sirkels)?', 'How does a drawing of ice differ from one of water (12 circles each)?'], ['Ys het netjiese rye; water het ’n deurmekaar rangskikking', 'Ice has neat rows; water has a jumbled arrangement'], [['Ys het meer en kleiner sirkels as wat die water in sy tekening het', 'Ice has more and smaller circles than the water has'], ['Water het ver uitmekaar sirkels', 'Water has circles far apart'], ['Daar is geen verskil in tekeninge nie', 'There is no difference between the two drawings at all']], ['Albei raak aan mekaar, maar net ys het ’n patroon.', 'Both touch, but only ice has a pattern.']),
    q(3, ['Hoekom vloei water maar ’n klip nie?', 'Why does water flow but a stone not?'], ['Waterdeeltjies kan verby mekaar gly; klipdeeltjies is in plek vas', 'Water particles can slide past each other; stone particles are held in place'], [['Water se deeltjies is baie kleiner as die deeltjies waaruit ’n klip bestaan, so dit vloei', 'Water’s particles are much smaller than the particles that make up a stone, so they flow'], ['’n Klip het geen deeltjies nie', 'A stone has no particles'], ['Water se deeltjies is ver uitmekaar', 'Water’s particles are far apart']], ['Dit hang van hoe die deeltjies kan beweeg af.', 'It depends on how the particles can move.']),
    q(3, ['Hoekom kan jy ’n braai van ver af ruik?', 'Why can you smell a braai from far away?'], ['Gasdeeltjies beweeg in alle rigtings en meng met die lug', 'Gas particles move in all directions and mix with the air'], [['Die rook se deeltjies is aan mekaar vas en dryf soos ’n wolk', 'The smoke’s particles are stuck together and drift like a cloud'], ['Die lug dra net die lig van die vuur', 'The air carries only the light of the fire'], ['Vaste deeltjies van die vleis vlieg in ’n regte lyn', 'Solid particles of the meat fly in a straight line']], ['Gasdeeltjies versprei.', 'Gas particles spread out.']),
    q(3, ['Wat gebeur met die spasie tussen deeltjies wanneer ’n vloeistof verdamp?', 'What happens to the space between the particles when a liquid evaporates?'], ['Dit word baie groter', 'It becomes much bigger'], [['Dit word baie kleiner', 'It becomes much smaller'], ['Dit bly presies dieselfde', 'It stays exactly the same'], ['Dit verdwyn heeltemal', 'It disappears completely']], ['Gasdeeltjies is ver uitmekaar.', 'Gas particles are far apart.']),
    q(3, ['Wat gebeur met waterdamp se deeltjies wanneer dit teen ’n koue venster kondenseer?', 'What happens to the particles of water vapour when it condenses on a cold window?'], ['Hulle vertraag en kom nader aan mekaar', 'They slow down and come closer together'], [['Hulle versnel en vlieg weg', 'They speed up and fly away'], ['Hulle versnel en vlieg weg van die venster af', 'They speed up and fly away from the glass'], ['Hulle verander in sandkorrels', 'They turn into grains of sand']], ['Afkoel vertraag deeltjies.', 'Cooling slows particles.']),
    q(3, ['’n Leerder teken ’n gas met 12 groot sirkels en ’n vloeistof met 12 klein sirkels. Wat is verkeerd?', 'A learner draws a gas with 12 big circles and a liquid with 12 small circles. What is wrong?'], ['Die deeltjies moet in albei ewe groot wees', 'The particles must be the same size in both'], [['Die vloeistof moet minder sirkels as die gas hê', 'The liquid must have fewer circles than the gas'], ['Gasse het geen deeltjies nie', 'Gases have no particles'], ['Niks, ’n gas het altyd groter deeltjies', 'Nothing, a gas always has bigger particles']], ['Die deeltjies verander nie van grootte nie.', 'The particles do not change size.']),
    q(4, ['’n Kersie van 10 wasdeeltjies smelt. Hoeveel deeltjies het die vloeibare was?', 'A piece of wax of 10 particles melts. How many particles does the liquid wax have?'], ['10', '10'], [['5', '5'], ['20', '20'], ['0', '0']], ['Smelt verander nie die getal deeltjies nie.', 'Melting does not change the number of particles.']),
    q(4, ['20 lugdeeltjies in ’n spuit word tot die helfte van die volume saamgepers. Wat is wáár?', '20 air particles in a syringe are squashed to half the volume. What is true?'], ['Daar is nog 20 deeltjies, maar hulle is nader aan mekaar', 'There are still 20 particles, but they are closer together'], [['Daar is nou net 10 deeltjies oor, want die helfte is weggedruk', 'There are now only 10 particles left, because half were squashed away'], ['Die deeltjies is nou half so groot', 'The particles are now half the size'], ['Die deeltjies het in water verander', 'The particles have turned into water']], ['Net die spasie tussen die deeltjies word kleiner.', 'Only the space between the particles gets smaller.']),
    q(4, ['Hoekom kan ’n vloeistof baie moeilik saamgepers word, maar ’n gas maklik?', 'Why is a liquid very hard to squash, but a gas easy?'], ['In ’n vloeistof raak die deeltjies reeds aan mekaar; ’n gas het ruim spasies', 'In a liquid the particles already touch; a gas has roomy spaces'], [['Vloeistofdeeltjies is baie groter as gasdeeltjies, daarom kan hulle nie saamgepers word nie', 'Liquid particles are much bigger than gas particles are, so they cannot be squashed'], ['Gasdeeltjies is aan mekaar vasgeplak', 'Gas particles are stuck to one another'], ['Vloeistowwe het geen deeltjies nie, net ’n vel', 'Liquids have no particles, only a skin']], ['Daar is geen spasie om te verklein nie.', 'There is no space left to shrink.']),
    q(4, ['Hoekom smaak ’n koppie tee oral soet nadat die suiker opgelos het?', 'Why does a cup of tea taste sweet everywhere after the sugar has dissolved?'], ['Die suikerdeeltjies is eweredig tussen die waterdeeltjies versprei', 'The sugar particles are spread evenly among the water particles'], [['Al die suiker het na die bodem van die koppie gesak en net die bokant is soet', 'All the sugar has sunk to the bottom of the cup and only the top is sweet'], ['Die water het in suiker verander', 'The water has turned into sugar'], ['Die suiker het verdwyn en die tee is self soet', 'The sugar has vanished and the tea is sweet itself']], ['Die oplossing is oral dieselfde.', 'The solution is the same everywhere.']),
    q(4, ['By watter mengsel versprei die vaste deeltjies tussen die waterdeeltjies?', 'In which mixture do the solid particles spread out between the water particles?'], ['Sout in water', 'Salt in water'], [['Sand in water', 'Sand in water'], ['Klei in water, net na roer', 'Clay in water, just after stirring'], ['Olie in water', 'Oil in water']], ['Net oplosbare stowwe versprei so.', 'Only soluble substances spread like this.']),
    q(5, ['Water kook en word stoom. Watter stelling oor die deeltjies is reg?', 'Water boils and becomes steam. Which statement about the particles is right?'], ['Dit is dieselfde deeltjies, nou ver uitmekaar en vinniger', 'They are the same particles, now far apart and faster'], [['Die deeltjies word groter en sit uit wanneer hulle warm word', 'The particles get bigger and swell when they are heated'], ['Die deeltjies verander in lugdeeltjies', 'The particles change into air particles'], ['Meer deeltjies word gemaak deur die hitte', 'More particles are made by the heat']], ['Net hul spasiëring en spoed verander.', 'Only their spacing and speed change.']),
    q(5, ['Thandi sê: “Sout smelt in water.” Hoe weet jy dit is verkeerd?', 'Thandi says: “Salt melts in water.” How do you know this is wrong?'], ['Die soutdeeltjies versprei net; verdamp die water en die sout kom terug', 'The salt particles only spread out; evaporate the water and the salt comes back'], [['Sout kan nie in water wees nie', 'Salt cannot be in water'], ['Smelt gebeur net by ys, en sout is nie ys nie, dus kan dit nie in water smelt nie', 'Melting only happens with ice, and salt is not ice, so it cannot melt in water at all'], ['Die sout het in water verander', 'The salt has changed into water']], ['Oplos is nie smelt nie: geen nuwe stof word gemaak nie.', 'Dissolving is not melting: no new substance is made.']),
    q(5, ['5 g suiker los op in 100 g water. Hoeveel weeg die oplossing?', '5 g of sugar dissolves in 100 g of water. How much does the solution weigh?'], ['105 g', '105 g'], [['100 g', '100 g'], ['95 g', '95 g'], ['5 g', '5 g']], ['Geen deeltjies gaan verlore nie.', 'No particles are lost.']),
  ],
};

// ---------- 3: kinds of mixtures, solutions and insoluble solids (Gr 6 T2) ----------
const beaker = (x: number, liquid: string) => `${liquid}<path d="M${x} 96 L${x} 232 L${x + 100} 232 L${x + 100} 96" fill="none" ${S} stroke-linejoin="round"/>`;
const mixBeakersSvg =
  beaker(20, `<rect x="22" y="140" width="96" height="90" fill="#e6d3b3"/><rect x="22" y="205" width="96" height="25" fill="#c9a66b"/>` + [[40, 215], [62, 220], [85, 213], [102, 222]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#a1773c"/>`).join('')) +
  beaker(150, `<rect x="152" y="140" width="96" height="90" fill="#bbe1f7"/><line x1="152" y1="140" x2="248" y2="140" stroke="#0277bd" stroke-width="3"/>`) +
  beaker(280, `<rect x="282" y="185" width="96" height="45" fill="#81d4fa"/><rect x="282" y="140" width="96" height="45" fill="#ffe082"/><line x1="282" y1="185" x2="378" y2="185" stroke="#8d6e63" stroke-width="2"/>`);

const filterSvg =
  `<path d="M150 200 L150 272 L250 272 L250 200" fill="none" ${S} stroke-linejoin="round"/><rect x="152" y="238" width="96" height="32" fill="#b3e5fc"/>` +
  `<circle cx="200" cy="198" r="5" fill="#4fc3f7" ${S}/>` +
  `<path d="M110 62 L290 62 L215 148 L215 182 L185 182 L185 148 Z" fill="#eceff1" ${S} stroke-linejoin="round"/>` +
  `<path d="M124 68 L276 68 L204 146 Z" fill="#fff8d6" stroke="#9e9e9e" stroke-width="2"/>` +
  [[170, 82], [200, 90], [226, 80], [190, 108], [214, 112], [200, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#8d6e63"/>`).join('');

const U3: Unit = {
  id: 'sci-mixtures-kinds',
  title: B('Mengsels en oplossings in die kombuis', 'Mixtures and solutions in the kitchen'),
  blurb: B('Sand, sout, suiker, mielieskroot: wat los op en wat nie?', 'Sand, salt, sugar, maize meal: what dissolves and what does not?'),
  pic: 'salt',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 2, subject: NST, topic: 'Matter and Materials: Mixtures' }, { grade: 6, term: 2, subject: NST, topic: 'Matter and Materials: Solutions as special mixtures' }],
  pages: [
    pg(
      ['Soorte mengsels', 'Kinds of mixtures'],
      [
        'Wanneer jy twee of meer stowwe saammeng sonder dat hulle nuwe stof word, het jy ’n mengsel. Elke stof hou sy eie eienskappe.\n\nDie stowwe kan op verskillende maniere gemeng wees:\n• vaste stof met vaste stof: sand en klippies, sout en peper\n• vaste stof met vloeistof: sand en water, kerriepoeier en water, gerasperde kaas in melk\n• vloeistof met vloeistof: olie en water, asyn en olie in slaaisous.\n\nLug is ’n mengsel van gasse.',
        'When you mix two or more substances without them becoming a new substance, you have a mixture. Each substance keeps its own properties.\n\nThe substances can be mixed in different ways:\n• solid with solid: sand and gravel, salt and pepper\n• solid with liquid: sand and water, curry powder and water, grated cheese in milk\n• liquid with liquid: oil and water, vinegar and oil in salad dressing.\n\nAir is a mixture of gases.',
      ],
      { pic: 'green-salad' },
    ),
    pg(
      ['Kyk mooi na die mengsel', 'Look closely at the mixture'],
      [
        'Sommige mengsels kan jy sien: in sand en water sien jy die sandkorrels, en die water is troebel. As jy wag, sak die sand na die bodem. In olie en water vorm daar twee lae, met die olie bo-op.\n\nAnder mengsels sien jy nie: soutwater lyk soos water. Dit is deurskynend en op elke plek dieselfde. Dis ’n oplossing, ’n spesiale soort mengsel wat eenvormig is.\n\nOnthou: ’n oplossing kan gekleur wees, soos rooi stroop in water, solank dit helder en eenvormig bly.',
        'Some mixtures you can see: in sand and water you see the grains of sand, and the water is cloudy. If you wait, the sand sinks to the bottom. In oil and water there are two layers, with the oil on top.\n\nOther mixtures you cannot see: salty water looks like water. It is see-through and the same everywhere. It is a solution, a special kind of mixture that is uniform.\n\nRemember: a solution can be coloured, like red cordial in water, as long as it stays clear and uniform.',
      ],
      {
        diagram: {
          svg: mixBeakersSvg,
          parts: [
            part('sand', 70, 214, ['Sand in water', 'Sand in water'], ['Sand is onoplosbaar: dit sak na die bodem.', 'Sand is insoluble: it sinks to the bottom.']),
            part('cloud', 70, 165, ['Troebel water', 'Cloudy water'], ['Die water is troebel net nadat dit geroer is.', 'The water is cloudy just after stirring.']),
            part('sol', 200, 180, ['Oplossing', 'Solution'], ['Soutwater: helder, oral dieselfde, die sout sak nooit.', 'Salty water: clear, the same everywhere, the salt never sinks.']),
            part('oil', 330, 162, ['Olie', 'Oil'], ['Olie meng nie met water nie en dryf bo-op.', 'Oil does not mix with water and floats on top.']),
            part('water', 330, 208, ['Water', 'Water'], ['Water vorm die onderste laag.', 'Water forms the bottom layer.']),
          ],
        },
      },
    ),
    pg(
      ['Oplosbaar en onoplosbaar', 'Soluble and insoluble'],
      [
        'Wanneer ’n stof in water verdwyn en ’n oplossing vorm, is dit oplosbaar. Die stof wat oplos, is die opgeloste stof; die vloeistof is die oplosmiddel. Suiker en sout is oplosbaar in water.\n\nOnoplosbare stowwe los nie op nie: hulle bly as stukkies in die water en sak uiteindelik. Voorbeelde: sand, kalkpoeier, meel, mieliemeel, kerriepoeier en vla-poeier. Hulle maak die water troebel.\n\nSuiker en sout “smelt” nie in water nie. Smelt is verhitting; oplos gebeur as die deeltjies tussen die water se deeltjies versprei.',
        'When a substance disappears in water and forms a solution, it is soluble. The substance that dissolves is the solute; the liquid is the solvent. Sugar and salt are soluble in water.\n\nInsoluble substances do not dissolve: they stay as bits in the water and eventually sink. Examples: sand, chalk powder, flour, maize meal, curry powder and custard powder. They make the water cloudy.\n\nSugar and salt do not “melt” in water. Melting is heating; dissolving happens when the particles spread out between the water particles.',
      ],
      { pic: 'teacup-without-handle', fun: ['Mielie-meel in water lyk soos ’n oplossing as jy dit roer, maar na ’n rukkie sak dit tog.', 'Maize meal in water may look like a solution when you stir it, but after a while it does sink.'] },
    ),
    pg(
      ['Skei van mengsels', 'Separating mixtures'],
      [
        'Hoe jy ’n mengsel skei, hang af van hoe die stowwe verskil.\n• Vaste stukke van verskillende groottes: sif of met die hand sorteer.\n• ’n Onoplosbare vaste stof in ’n vloeistof: filtreer. Die vloeistof wat deurloop, is die filtraat; die vaste stof wat agterbly, is die residu.\n• Sand wat bodem toe gesak het: laat dit sak en skink die water versigtig af (afskink).\n• Olie bo-op water: skep dit versigtig af of skink dit af.\n\nDaar is ’n beperking: filtreer en sif kan nie ’n oplossing skei nie, want die opgeloste deeltjies is te klein en gaan deur.',
        'How you separate a mixture depends on how the substances differ.\n• Solid pieces of different sizes: sieve or sort by hand.\n• An insoluble solid in a liquid: filter. The liquid that runs through is the filtrate; the solid left behind is the residue.\n• Sand that has sunk to the bottom: let it settle and pour the water off carefully (decanting).\n• Oil on top of water: skim it off or pour it off carefully.\n\nThere is a limit: filtering and sieving cannot separate a solution, because the dissolved particles are too small and pass through.',
      ],
      {
        diagram: {
          svg: filterSvg,
          parts: [
            part('funnel', 130, 76, ['Tregter', 'Funnel'], ['Die tregter hou die filtreerpapier vas.', 'The funnel holds the filter paper.']),
            part('paper', 240, 90, ['Filtreerpapier', 'Filter paper'], ['Papier met baie fyn gaatjies: water gaan deur, vaste stof nie.', 'Paper with very fine holes: water passes through, solids do not.']),
            part('resid', 200, 108, ['Residu', 'Residue'], ['Die onoplosbare vaste stof wat op die papier agterbly.', 'The insoluble solid left behind on the paper.']),
            part('filt', 200, 256, ['Filtraat', 'Filtrate'], ['Die vloeistof wat deur die papier geloop het.', 'The liquid that has passed through the paper.']),
          ],
        },
      },
    ),
    pg(
      ['Kry die opgeloste stof terug', 'Getting the dissolved substance back'],
      [
        'Sout wat in water opgelos is, gaan reg deur ’n filter. Om dit terug te kry, laat jy die water verdamp: die water word waterdamp en die sout bly agter as kristalle.\n\nSoutboere by Velddrif aan die Weskus laat seewater in vlak panne loop. Die son en wind laat die water verdamp en die sout bly agter.\n\nSamevatting: sand en sout in water? Filtreer eers die sand uit en verdamp dan die filtraat om die sout te kry.',
        'Salt that has dissolved in water goes straight through a filter. To get it back, you let the water evaporate: the water becomes water vapour and the salt stays behind as crystals.\n\nSalt farmers at Velddrif on the West Coast let sea water run into shallow pans. The sun and wind make the water evaporate and the salt is left behind.\n\nIn short: sand and salt in water? First filter out the sand, then evaporate the filtrate to get the salt.',
      ],
      { pic: 'sun' },
    ),
  ],
  asks: [
    q(1, ['Wat is ’n mengsel?', 'What is a mixture?'], ['Twee of meer stowwe wat saam is maar nie nuwe stof word nie', 'Two or more substances together that do not become a new substance'], [['Een enkele stof wat baie warm geword het nadat dit lank verhit is', 'One single substance that has become very hot after it has been heated for a long time'], ['’n Stof wat nie kan oplos nie', 'A substance that cannot dissolve'], ['Net lug en water', 'Only air and water']], ['Elke stof hou sy eie eienskappe.', 'Each substance keeps its own properties.']),
    q(1, ['Watter een is ’n mengsel van ’n vaste stof en ’n vloeistof?', 'Which is a mixture of a solid and a liquid?'], ['Sand en water', 'Sand and water'], [['Sout en peper', 'Salt and pepper'], ['Olie en asyn', 'Oil and vinegar'], ['Lug', 'Air']], ['Sand is vas, water is ’n vloeistof.', 'Sand is a solid, water is a liquid.']),
    q(1, ['Wat gebeur as jy olie in water gooi?', 'What happens when you pour oil into water?'], ['Daar vorm twee lae, olie bo-op', 'Two layers form, with the oil on top'], [['Die olie los heeltemal op', 'The oil dissolves completely'], ['Die olie sink na die bodem van die glas', 'The oil sinks to the bottom'], ['Die water verdamp dadelik', 'The water evaporates immediately and the oil stays']], ['Olie meng nie met water nie.', 'Oil does not mix with water.']),
    q(1, ['Hoe lyk ’n oplossing?', 'What does a solution look like?'], ['Dieselfde oral', 'The same everywhere'], [['Troebel met stukkies', 'Cloudy with small bits'], ['In twee lae', 'In two layers'], ['Altyd kleurloos', 'Always colourless']], ['’n Oplossing is eenvormig.', 'A solution is uniform.']),
    q(2, ['Watter een los in water op?', 'Which one dissolves in water?'], ['Sout', 'Salt'], [['Sand', 'Sand'], ['Mieliemeel', 'Maize meal'], ['Kalkpoeier', 'Chalk powder']], ['Sout is oplosbaar.', 'Salt is soluble.']),
    q(2, ['Watter een los NIE in water op nie?', 'Which one does NOT dissolve in water?'], ['Kerriepoeier', 'Curry powder'], [['Suiker', 'Sugar'], ['Sout', 'Salt'], ['Hulle los almal op', 'They all dissolve']], ['Dit bly as stukkies in die water.', 'It stays as bits in the water.']),
    q(2, ['Gerasperde kaas in melk is ’n mengsel van …', 'Grated cheese in milk is a mixture of …'], ['’n vaste stof en ’n vloeistof', 'a solid and a liquid'], [['twee verskillende vloeistowwe', 'two different liquids'], ['twee vaste stowwe', 'two solids'], ['twee gasse', 'two gases']], ['Kaas is vas; melk is vloeibaar.', 'Cheese is solid; milk is liquid.']),
    q(2, ['Hoe skei jy sand en klippies?', 'How do you separate sand and gravel?'], ['Met ’n sif', 'With a sieve'], [['Deur te verdamp', 'By evaporating'], ['Met ’n termometer', 'With a thermometer'], ['Deur te vries', 'By freezing']], ['Die sand gaan deur, die klippies nie.', 'The sand falls through, the gravel does not.']),
    q(2, ['Wat gebruik jy om modderige water skoner te maak?', 'What do you use to make muddy water cleaner?'], ['’n Filter', 'A filter'], [['’n Magneet', 'A magnet'], ['’n Termometer', 'A thermometer'], ['’n Liniaal', 'A ruler']], ['Die vaste modder bly in die filter.', 'The solid mud stays in the filter.']),
    q(2, ['Hoe kry jy sout uit soutwater?', 'How do you get salt out of salty water?'], ['Laat die water verdamp', 'Let the water evaporate'], [['Filtreer dit deur papier', 'Filter it through paper'], ['Sif dit', 'Sieve it'], ['Roer dit vinniger', 'Stir it faster']], ['Die sout bly as kristalle agter.', 'The salt is left behind as crystals.']),
    q(3, ['Hoekom kan jy nie suikerwater met ’n filter skei nie?', 'Why can you not separate sugar water with a filter?'], ['Die opgeloste deeltjies is so klein dat hulle deur die papier gaan', 'The dissolved particles are so small that they pass through the paper'], [['Suikerkorrels is veel te swaar en te groot om deur die filtreerpapier te kom', 'Sugar grains are far too heavy and big to be able to get through the filter paper'], ['Filtreerpapier suig die water op', 'Filter paper soaks up the water'], ['Suiker is ’n gas', 'Sugar is a gas']], ['Opgeloste stowwe loop saam deur.', 'Dissolved substances go through with the liquid.']),
    q(3, ['Watter een is ’n oplossing?', 'Which one is a solution?'], ['Soutwater', 'Salty water'], [['Meel in water', 'Flour in water'], ['Sand in water', 'Sand in water'], ['Vlapoeier in water', 'Custard powder in water']], ['Dit is helder en oral dieselfde.', 'It is clear and the same everywhere.']),
    q(3, ['Kerriepoeier word in water geroer en sak later. Hoekom?', 'Curry powder is stirred into water and later sinks. Why?'], ['Dit is onoplosbaar', 'It is insoluble'], [['Dit is ’n gas', 'It is a gas'], ['Dit het gesmelt', 'It melted'], ['Dit het in water verander', 'It turned into water']], ['Onoplosbare stowwe sak.', 'Insoluble substances sink.']),
    q(3, ['Suiker word in tee geroer. Wat is die opgeloste stof en wat die oplosmiddel?', 'Sugar is stirred into tea. What is the solute and what is the solvent?'], ['Suiker is die opgeloste stof; die tee (water) is die oplosmiddel', 'Sugar is the solute; the tea (water) is the solvent'], [['Tee is die opgeloste stof wat oplos; suiker is die oplosmiddel wat dit oplos', 'Tea is the solute that dissolves; sugar is the solvent that does the dissolving'], ['Albei is oplosmiddels', 'Both are solvents'], ['Albei is opgeloste stowwe', 'Both are solutes']], ['Die stof wat oplos is die opgeloste stof.', 'The substance that dissolves is the solute.']),
    q(3, ['Rooi stroop in water lyk rooi maar helder. Is dit ’n oplossing?', 'Red cordial in water looks red but clear. Is it a solution?'], ['Ja, want dit is helder en oral dieselfde', 'Yes, because it is clear and the same everywhere'], [['Nee, want ’n oplossing moet kleurloos wees', 'No, because a solution must be colourless'], ['Nee, want dit is rooi', 'No, because a real solution must always be colourless like water'], ['Ja, maar net as dit gekook is', 'Yes, but only if it has been boiled']], ['Kleur maak nie saak nie; eenvormigheid wel.', 'Colour does not matter; uniformity does.']),
    q(3, ['Olie dryf bo-op water. Hoe skei jy hulle?', 'Oil floats on water. How do you separate them?'], ['Skink die boonste laag versigtig af', 'Carefully pour off the top layer'], [['Verdamp die mengsel tot dit droog is', 'Evaporate the mixture until it is dry'], ['Gebruik ’n magneet', 'Use a magnet'], ['Filtreer dit deur ’n sif', 'Filter it through a sieve']], ['Die lae lê apart.', 'The layers lie separately.']),
    q(4, ['Beker A is troebel met sand onder, B is helder, C het twee lae. Watter is mengsels wat NIE oplossings is nie?', 'Beaker A is cloudy with sand below, B is clear, C has two layers. Which are mixtures that are NOT solutions?'], ['A en C', 'A and C'], [['Net B', 'Only B'], ['B en C', 'B and C'], ['Almal is oplossings', 'All are solutions']], ['’n Oplossing is helder en eenvormig.', 'A solution is clear and uniform.']),
    q(4, ['’n Mengsel van sand, sout en ystervyl. Wat is die beste volgorde om hulle te skei?', 'A mixture of sand, salt and iron filings. What is the best order to separate them?'], ['Magneet, dan water byvoeg en filtreer, dan die filtraat verdamp', 'Magnet, then add water and filter, then evaporate the filtrate'], [['Verdamp, dan magneet, dan filtreer', 'Evaporate, then magnet, then filter'], ['Filtreer alles sonder enige water, dan magneet, dan verdamp wat oorbly', 'Filter it all without any water, then magnet, then evaporate the rest'], ['Net verdamp, dan is almal geskei', 'Just evaporate, then all are separated']], ['Elke stap gebruik ’n ander eienskap.', 'Each step uses a different property.']),
    q(4, ['Meel in water lyk eers troebel, en na ’n uur lê daar ’n laag onder. Wat sê dit?', 'Flour in water is first cloudy, and after an hour there is a layer below. What does this tell us?'], ['Meel is onoplosbaar en sak stadig', 'Flour is insoluble and sinks slowly'], [['Meel is oplosbaar en het gekristalliseer', 'Flour is soluble and has crystallised'], ['Water het in meel verander', 'Water has turned into flour'], ['Meel het gesmelt en weer gestol', 'Flour has melted and set again']], ['Dit sak omdat dit nie opgelos het nie.', 'It sinks because it did not dissolve.']),
    q(4, ['Seewater verdamp in ’n pan in die son by Velddrif. Wat bly agter?', 'Sea water evaporates in a pan in the sun at Velddrif. What is left behind?'], ['Soutkristalle', 'Salt crystals'], [['Net skoon water', 'Only clean water'], ['Sand en klippies', 'Sand and stones'], ['Niks', 'Nothing']], ['Die sout verdamp nie saam met die water nie.', 'The salt does not evaporate with the water.']),
    q(4, ['In ’n mengsel van sand en ystervyl, wat hou elke deel?', 'In a mixture of sand and iron filings, what does each part keep?'], ['Die yster word steeds deur ’n magneet aangetrek; die sand nie', 'The iron is still attracted by a magnet; the sand is not'], [['Beide die yster en die sand word ewe sterk deur ’n magneet aangetrek', 'Both the iron and the sand are attracted by a magnet to the same degree'], ['Geen een het eienskappe nie', 'Neither has properties'], ['Die sand raak magneties', 'The sand becomes magnetic']], ['In ’n mengsel behou stowwe hul eienskappe.', 'In a mixture the substances keep their properties.']),
    q(5, ['Jy filtreer helder soutwater. Wat bly op die filtreerpapier?', 'You filter clear salty water. What is left on the filter paper?'], ['Niks', 'Nothing'], [['Alles van die sout', 'All of the salt'], ['Die helfte van die sout', 'Half of the salt'], ['Net die water', 'Only the water']], ['Die opgeloste sout gaan deur die papier.', 'The dissolved salt goes through the paper.']),
    q(5, ['Sand en sout is saam in water gemeng. Watter twee stappe, in volgorde, gee albei stowwe apart terug?', 'Sand and salt are mixed together in water. Which two steps, in order, give both substances back separately?'], ['Filtreer die sand uit, verdamp dan die filtraat', 'Filter out the sand, then evaporate the filtrate'], [['Verdamp eers tot dit droog is, filtreer dan die sand', 'Evaporate first until it is dry, then filter the sand'], ['Sif die mengsel, skink dit dan af', 'Sieve the mixture, then pour it off'], ['Verhit tot dit kook, filtreer dan', 'Heat until it boils, then filter']], ['Die sand bly op die papier; die sout bly in die filtraat.', 'The sand stays on the paper; the salt stays in the filtrate.']),
    q(5, ['Watter stelling oor oplossings is reg?', 'Which statement about solutions is correct?'], ['Die opgeloste stof kan teruggekry word deur die oplosmiddel te laat verdamp', 'The solute can be recovered by letting the solvent evaporate'], [['’n Oplossing kan met ’n baie fyn sif of met filtreerpapier maklik geskei word', 'A solution can be separated with a fine sieve or filter paper'], ['Die opgeloste stof sak altyd na die bodem', 'The solute always sinks to the bottom'], ['’n Oplossing is altyd kleurloos', 'A solution is always colourless']], ['Verdamping laat die opgeloste stof agter.', 'Evaporation leaves the solute behind.']),
  ],
};

// ---------- 4: fuels from oil and comparing fuels (Gr 4 T3, Gr 5 T3) ----------
const towerSvg =
  `<rect x="150" y="28" width="76" height="244" rx="14" fill="#cfd8dc" ${S}/>` +
  [66, 102, 138, 174, 210].map((y) => `<line x1="152" y1="${y}" x2="224" y2="${y}" stroke="#78909c" stroke-width="3"/>`).join('') +
  `<line x1="226" y1="48" x2="290" y2="48" stroke="#333" stroke-width="3"/><line x1="226" y1="84" x2="290" y2="84" stroke="#333" stroke-width="3"/><line x1="226" y1="120" x2="290" y2="120" stroke="#333" stroke-width="3"/><line x1="226" y1="156" x2="290" y2="156" stroke="#333" stroke-width="3"/><line x1="226" y1="192" x2="290" y2="192" stroke="#333" stroke-width="3"/><line x1="226" y1="250" x2="290" y2="250" stroke="#333" stroke-width="3"/>` +
  `<rect x="290" y="36" width="70" height="24" rx="4" fill="#e1bee7" ${S}/><rect x="290" y="72" width="70" height="24" rx="4" fill="#ffe082" ${S}/><rect x="290" y="108" width="70" height="24" rx="4" fill="#b3e5fc" ${S}/><rect x="290" y="144" width="70" height="24" rx="4" fill="#ffcc80" ${S}/><rect x="290" y="180" width="70" height="24" rx="4" fill="#a1887f" ${S}/><rect x="290" y="238" width="70" height="24" rx="4" fill="#424242" ${S}/>` +
  arrow(34, 214, 146, 214, '#5d4037') + `<rect x="14" y="196" width="26" height="36" rx="4" fill="#4e342e" ${S}/>`;

const fuelData: Array<[number, string]> = [[28, '#ffcc80'], [20, '#90a4ae'], [18, '#d7a86e'], [14, '#f5deb3'], [12, '#a1887f']];
const fuelBarsSvg =
  `<line x1="40" y1="250" x2="385" y2="250" stroke="#333" stroke-width="3"/><line x1="40" y1="250" x2="40" y2="24" stroke="#333" stroke-width="3"/>` +
  [60, 130, 200].map((y) => `<line x1="40" y1="${250 - y}" x2="385" y2="${250 - y}" stroke="#dde3ea" stroke-width="1.5"/>`).join('') +
  fuelData.map(([v, c], i) => `<rect x="${58 + i * 66}" y="${250 - v * 7}" width="46" height="${v * 7}" fill="${c}" ${S}/>`).join('');

const U4: Unit = {
  id: 'sci-fuels-compare',
  title: B('Brandstowwe uit olie en hoe ons hulle vergelyk', 'Fuels from oil, and how we compare fuels'),
  blurb: B('Petrol, paraffien, kersvet en ’n grondboontjie: watter gee die meeste hitte?', 'Petrol, paraffin, candle wax and a peanut: which gives the most heat?'),
  pic: 'fuel-pump',
  ages: ['6-8', '9-11'],
  caps: [{ grade: 4, term: 3, subject: NST, topic: 'Energy and Change: Energy around us (stored energy, fuels from crude oil)' }, { grade: 5, term: 3, subject: NST, topic: 'Energy and Change: Stored energy in fuel' }],
  pages: [
    pg(
      ['Brandstowwe bêre energie', 'Fuels store energy'],
      [
        'Hout, steenkool, petrol, paraffien, gas en kersvet is brandstowwe. ’n Brandstof is ’n stof met gestoorde energie wat ons kan vrystel deur dit te verbrand. Wanneer dit brand, kry ons hitte en lig.\n\nDie energie in hout en steenkool kom oorspronklik van die son: plante het sonlig gevang en as gestoorde energie in hulle gebou. Ook kos is ’n soort brandstof vir jou liggaam.\n\nHoe meer energie ’n brandstof stoor, hoe meer hitte kry jy van dieselfde massa.',
        'Wood, coal, petrol, paraffin, gas and candle wax are fuels. A fuel is a substance with stored energy that we can release by burning it. When it burns, we get heat and light.\n\nThe energy in wood and coal comes originally from the Sun: plants captured sunlight and stored it as energy in themselves. Food is also a kind of fuel for your body.\n\nThe more energy a fuel stores, the more heat you get from the same mass.',
      ],
      { pic: 'fire' },
    ),
    pg(
      ['Ru-olie en sy produkte', 'Crude oil and its products'],
      [
        'Ru-olie is ’n dik, donker vloeistof wat uit die aardkors gepomp word. Dis gevorm uit klein see-organismes wat miljoene jare gelede gesterf het. Dit self is nie baie nuttig nie.\n\nIn ’n olieraffinadery word dit verhit en in dele geskei. Van bo na onder kry ons gasse (soos huisgas), petrol vir motors, paraffien en straalbrandstof vir stowe, lampe en vliegtuie, diesel vir lorries en bakkies, en swaar dele soos kersvet en teer vir paaie.\n\nVan olie word ook plastiek en verf gemaak.',
        'Crude oil is a thick, dark liquid pumped from the Earth’s crust. It formed from tiny sea creatures that died millions of years ago. By itself it is not very useful.\n\nIn an oil refinery it is heated and separated into parts. From top to bottom we get gases (such as cooking gas), petrol for cars, paraffin and jet fuel for stoves, lamps and aeroplanes, diesel for trucks and bakkies, and heavy parts such as candle wax and tar for roads.\n\nPlastics and paint are also made from oil.',
      ],
      {
        diagram: {
          svg: towerSvg,
          parts: [
            part('crude', 28, 214, ['Ru-olie', 'Crude oil'], ['Die verhitte ru-olie kom hier die toring in.', 'The heated crude oil enters the tower here.']),
            part('gas', 325, 48, ['Gasse', 'Gases'], ['Die ligste deel bo: huisgas vir stowe.', 'The lightest part at the top: cooking gas for stoves.']),
            part('petrol', 325, 84, ['Petrol', 'Petrol'], ['Brandstof vir motors.', 'Fuel for cars.']),
            part('paraffin', 325, 120, ['Paraffien en straalbrandstof', 'Paraffin and jet fuel'], ['Vir stowe, lampe en vliegtuie.', 'For stoves, lamps and aeroplanes.']),
            part('diesel', 325, 156, ['Diesel', 'Diesel'], ['Vir lorries, bakkies en trekkers.', 'For trucks, bakkies and tractors.']),
            part('wax', 325, 192, ['Smeerolie en was', 'Lubricating oil and wax'], ['Swaar dele: smeerolie vir enjins en was vir kerse.', 'Heavy parts: oil for engines and wax for candles.']),
            part('tar', 325, 250, ['Teer', 'Tar'], ['Die swaarste deel onder: teer vir paaie.', 'The heaviest part at the bottom: tar for roads.']),
          ],
        },
      },
    ),
    pg(
      ['Vergelyk brandstowwe', 'Comparing fuels'],
      [
        'Hoe vind jy uit watter brandstof die meeste hitte gee? Met ’n regverdige toets. Verbrand ewe veel van elke brandstof (bv. 1 g) onder ’n blik met dieselfde hoeveelheid water (100 ml) op dieselfde afstand, en meet hoeveel die water se temperatuur styg.\n\nIn ’n voorbeeldtoets was die temperatuurstyging: kersvet 28 °C, steenkool 20 °C, ’n grondboontjie 18 °C, ’n koekie 14 °C en droë hout 12 °C.\n\nDie langste kolom wys die brandstof wat die meeste energie vrygestel het. Dit werk net as alles anders dieselfde bly. Doen die toets altyd met ’n onderwyser by: ’n vlam is gevaarlik.',
        'How do you find out which fuel gives the most heat? With a fair test. Burn the same amount of each fuel (say 1 g) under a tin containing the same amount of water (100 ml) at the same distance, and measure how much the water’s temperature rises.\n\nIn an example test the temperature rise was: candle wax 28 °C, coal 20 °C, a peanut 18 °C, a biscuit 14 °C and dry wood 12 °C.\n\nThe tallest bar shows the fuel that released the most energy. It only works if everything else stays the same. Always do this test with a teacher present: a flame is dangerous.',
      ],
      {
        diagram: {
          svg: fuelBarsSvg,
          parts: [
            part('wax', 81, 70, ['Kersvet', 'Candle wax'], ['28 °C styging: die meeste hitte.', '28 °C rise: the most heat.']),
            part('coal', 147, 120, ['Steenkool', 'Coal'], ['20 °C styging.', '20 °C rise.']),
            part('nut', 213, 140, ['Grondboontjie', 'Peanut'], ['18 °C styging: kos is ook ’n brandstof.', '18 °C rise: food is a fuel too.']),
            part('biscuit', 279, 170, ['Koekie', 'Biscuit'], ['14 °C styging.', '14 °C rise.']),
            part('wood', 345, 182, ['Droë hout', 'Dry wood'], ['12 °C styging: die minste hitte per gram.', '12 °C rise: the least heat per gram.']),
          ],
        },
      },
    ),
    pg(
      ['’n Brandstof moet eers aan die brand raak', 'A fuel must first be ignited'],
      [
        'Geen brandstof brand sommer vanself nie. Dit moet eers genoeg hitte kry om aan die brand te raak. Papier en droë gras vat vinnig vuur; ’n blok hout moet eers warm word; steenkool het baie hitte nodig; ’n kers het ’n lont nodig wat die was laat verdamp.\n\nPetrol en paraffien gee dampe wat baie maklik aan die brand slaan, selfs ’n entjie van ’n vlam af. Gebruik dus nooit petrol om ’n vuur aan te steek nie.\n\nEn onthou: ’n brandstof het ook lug (suurstof) nodig om aan te hou brand. ’n Wind maak ’n vuur dikwels vinniger omdat dit meer suurstof bring.',
        'No fuel just burns by itself. It must first get enough heat to ignite. Paper and dry grass catch fire quickly; a log must first warm up; coal needs a lot of heat; a candle needs a wick that makes the wax evaporate.\n\nPetrol and paraffin give off vapours that ignite very easily, even a little way from a flame. So never use petrol to light a fire.\n\nAnd remember: a fuel also needs air (oxygen) to keep burning. Wind often makes a fire burn faster because it brings more oxygen.',
      ],
      { pic: 'fire-extinguisher' },
    ),
    pg(
      ['Verstandig en veilig met brandstowwe', 'Using fuels wisely and safely'],
      [
        'Steenkool, olie en natuurlike gas is fossielbrandstowwe: hulle het oor miljoene jare gevorm en sal opraak. Hout kan weer groei, maar net as ons nuwe bome plant.\n\nBêre petrol en paraffien in gemerkte houers, weg van kinders en vlamme. Vul ’n paraffienstoof nooit terwyl dit nog brand of warm is nie. Verbrand brandstowwe maak ook gasse wat die lug besoedel, so spaar brandstof: loop of ry saam met ander waar jy kan.\n\nOm brandstof te vergelyk help ons kies: ’n brandstof wat baie hitte gee en goedkoop is, is nie altyd die veiligste nie.',
        'Coal, oil and natural gas are fossil fuels: they formed over millions of years and will run out. Wood can grow again, but only if we plant new trees.\n\nStore petrol and paraffin in labelled containers, away from children and flames. Never fill a paraffin stove while it is still burning or hot. Burning fuels also make gases that pollute the air, so save fuel: walk or share a ride where you can.\n\nComparing fuels helps us to choose: a fuel that gives a lot of heat and is cheap is not always the safest.',
      ],
      { pic: 'oil-drum' },
    ),
  ],
  asks: [
    q(1, ['Wat is ’n brandstof?', 'What is a fuel?'], ['’n Stof met gestoorde energie wat ons deur verbranding kan vrystel', 'A substance with stored energy that we can release by burning'], [['’n Stof wat nooit kan brand nie en dus ook nooit enige energie kan stoor nie', 'A substance that can never burn and so can never store any energy'], ['’n Vloeistof wat in ’n motor sit', 'A liquid that sits in a car'], ['’n Warm voorwerp', 'A hot object']], ['Dit stoor energie.', 'It stores energy.']),
    q(1, ['Watter een is ’n brandstof?', 'Which one is a fuel?'], ['Petrol', 'Petrol'], [['Droë sand', 'Dry sand'], ['Glas', 'Glass'], ['Water', 'Water']], ['Petrol brand en gee energie.', 'Petrol burns and gives energy.']),
    q(1, ['Wat is ru-olie?', 'What is crude oil?'], ['’n Dik, donker vloeistof uit die aarde', 'A thick, dark liquid from the Earth'], [['’n Helder gas in die lug', 'A clear gas in the air'], ['’n Helder gas wat met die lug gemeng is', 'A clear gas that is mixed in the air'], ['’n Plant wat in die see groei', 'A plant that grows in the sea']], ['Dit word onder die grond uitgepomp.', 'It is pumped from under the ground.']),
    q(1, ['Wat kry ons as ’n brandstof brand?', 'What do we get when a fuel burns?'], ['Hitte en lig', 'Heat and light'], [['Net koue', 'Only cold'], ['Net klank', 'Only sound'], ['Water en sand', 'Water and sand']], ['Gestoorde energie word hitte en lig.', 'Stored energy becomes heat and light.']),
    q(2, ['Watter brandstof gebruik ’n vliegtuig?', 'Which fuel does an aeroplane use?'], ['Straalbrandstof', 'Jet fuel'], [['Hout', 'Wood'], ['Kersvet', 'Candle wax'], ['Groot stukke steenkool', 'Coal']], ['Straalbrandstof kom uit ru-olie.', 'Jet fuel comes from crude oil.']),
    q(2, ['Watter een kom van ru-olie?', 'Which one comes from crude oil?'], ['Kersvet', 'Candle wax'], [['Hout', 'Wood'], ['Mieliemeel', 'Maize meal'], ['Katoen', 'Cotton']], ['Die swaar dele van ru-olie gee was.', 'The heavy parts of crude oil give wax.']),
    q(2, ['Van waar kom die energie in steenkool oorspronklik?', 'Where does the energy in coal originally come from?'], ['Van die son, deur plante', 'From the Sun, through plants'], [['Van die maan, wat snags skyn', 'From the Moon, as it shines at night'], ['Van die wind', 'From the wind'], ['Van die see se sout', 'From the salt of the sea']], ['Steenkool is gemaak van ou plante.', 'Coal is made from ancient plants.']),
    q(2, ['Wat doen ’n olieraffinadery?', 'What does an oil refinery do?'], ['Dit skei ru-olie in nuttige dele soos petrol en diesel', 'It separates crude oil into useful parts such as petrol and diesel'], [['Dit maak van die ru-olie skoon drinkwater vir die hele dorp', 'It turns the crude oil into clean drinking water for the whole town'], ['Dit plant nuwe olie in die grond', 'It plants new oil in the ground'], ['Dit maak hout in steenkool', 'It turns wood into coal']], ['Verhit en geskei in dele.', 'Heated and separated into parts.']),
    q(2, ['Watter vloeistof moet in ’n gemerkte houer weg van kinders gebêre word?', 'Which liquid must be stored in a labelled container away from children?'], ['Paraffien', 'Paraffin'], [['Kraanwater', 'Water'], ['Melk', 'Milk'], ['Appelsap', 'Apple juice']], ['Paraffien is brandbaar en giftig.', 'Paraffin is flammable and poisonous.']),
    q(2, ['Watter een is ’n produk wat ook uit olie gemaak word?', 'Which one is also made from oil?'], ['Plastiek', 'Plastic'], [['Glas', 'Glass'], ['Vensterglas', 'Window glass'], ['Wol', 'Wool']], ['Plastiek en verf kom van olie.', 'Plastic and paint come from oil.']),
    q(3, ['Jy vergelyk brandstowwe. Wat moet dieselfde bly?', 'You compare fuels. What must stay the same?'], ['Die massa brandstof, die hoeveelheid water en die afstand', 'The mass of fuel, the amount of water and the distance'], [['Die soort brandstof wat jy gebruik, dit kan enigiets wees wat jy wil', 'The kind of fuel you use, which can be anything you like'], ['Die temperatuur van elke brandstof na die toets', 'The temperature of each fuel after the test'], ['Niks hoef dieselfde te bly nie', 'Nothing needs to stay the same']], ['Net die brandstof verander.', 'Only the fuel changes.']),
    q(3, ['In die grafiek styg die water 28 °C met kersvet en 12 °C met hout. Watter gee meer hitte per gram?', 'In the graph the water rises 28 °C with candle wax and 12 °C with wood. Which gives more heat per gram?'], ['Kersvet', 'Candle wax'], [['Hout', 'Wood'], ['Albei ewe veel', 'Both the same'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['Hoër styging = meer hitte.', 'Higher rise = more heat.']),
    q(3, ['Steenkool het 20 °C en ’n grondboontjie 18 °C gestyg. Hoeveel meer is dit?', 'Coal raised the water 20 °C and a peanut 18 °C. How much more is that?'], ['2 °C', '2 °C'], [['38 °C', '38 °C'], ['18 °C', '18 °C'], ['20 °C', '20 °C']], ['20 − 18 = 2.', '20 − 18 = 2.']),
    q(3, ['Hoekom is dit gevaarlik om petrol vir ’n braaivuur te gebruik?', 'Why is it dangerous to use petrol to light a braai fire?'], ['Die dampe vat baie maklik vuur en kan skielik opvlam', 'The vapours ignite very easily and can flare up suddenly'], [['Petrol brand glad nie, so die vuur sal net uitgaan en doodbly', 'Petrol does not burn at all, so the fire would simply go out'], ['Petrol los in die vleis op', 'Petrol dissolves in the meat'], ['Petrol maak die vuur koud', 'Petrol makes the fire cold']], ['Petroldampe is gevaarlik.', 'Petrol vapours are dangerous.']),
    q(3, ['Watter een is NIE ’n fossielbrandstof nie?', 'Which one is NOT a fossil fuel?'], ['Hout', 'Wood'], [['Steenkool', 'Coal'], ['Petrol', 'Petrol'], ['Natuurlike gas', 'Natural gas']], ['Hout kan weer groei.', 'Wood can grow again.']),
    q(3, ['Hoekom het ’n brandstof hitte nodig om aan te gaan brand?', 'Why does a fuel need heat to start burning?'], ['Dit het genoeg energie nodig om te ontbrand', 'It needs enough energy to ignite'], [['Dit moet eers nat wees voordat dit kan brand en vlam vat', 'It must be wet before it can burn'], ['Hitte maak dit koud', 'Heat makes it cold'], ['Hitte maak dit swaarder', 'Heat makes it heavier']], ['Ontbranding vereis hitte.', 'Ignition requires heat.']),
    q(4, ['Die water begin by 20 °C en eindig by 48 °C na kersvet. Hoeveel het dit gestyg?', 'The water starts at 20 °C and ends at 48 °C after candle wax. How much has it risen?'], ['28 °C', '28 °C'], [['68 °C', '68 °C'], ['48 °C', '48 °C'], ['8 °C', '8 °C']], ['48 − 20 = 28.', '48 − 20 = 28.']),
    q(4, ['’n Leerder verbrand 1 g kersvet en 2 g hout. Wat is verkeerd met die toets?', 'A learner burns 1 g of candle wax and 2 g of wood. What is wrong with the test?'], ['Die massas verskil, so dit is nie regverdig nie', 'The masses differ, so it is not fair'], [['Dit is regverdig omdat hout minder as was is en dus minder hitte gee', 'It is fair because wood is less than wax'], ['Hout kan nie in so ’n toets gebruik word nie', 'Wood cannot be used in such a test'], ['Kersvet is ’n gas', 'Candle wax is a gas']], ['Ewe veel brandstof moet gebruik word.', 'The same amount of fuel must be used.']),
    q(4, ['’n Grondboontjie verhit water, al is dit nie uit olie nie. Hoekom?', 'A peanut heats water, even though it is not from oil. Why?'], ['Dit het gestoorde energie van die son, soos ’n brandstof', 'It has stored energy from the Sun, like a fuel'], [['Dit het gestoorde elektrisiteit, net soos ’n batterytjie in ’n flitslig', 'It has stored electricity, like a battery in a torch does'], ['Dit is eintlik gemaak van steenkool', 'It is really made of coal'], ['Water word van nature warm as dit naby ’n neut is', 'Water naturally gets warm near a nut']], ['Kos stoor energie wat plante uit sonlig gekry het.', 'Food stores energy that plants got from sunlight.']),
    q(4, ['Watter gevolgtrekking word deur die grafiek ondersteun?', 'Which conclusion is supported by the graph?'], ['Kersvet gee meer hitte per gram as droë hout', 'Candle wax gives more heat per gram than dry wood'], [['Droë hout is altyd die slegste brandstof vir enigiets', 'Dry wood is always the worst fuel for anything'], ['Steenkool is goedkoper as kersvet', 'Coal is always cheaper than candle wax per kilogram'], ['’n Koekie is gevaarliker as petrol', 'A biscuit is more dangerous than petrol']], ['Gebruik net wat die data wys.', 'Use only what the data shows.']),
    q(4, ['Hoekom brand ’n veldbrand vinniger as die wind waai?', 'Why does a veld fire burn faster when the wind blows?'], ['Die wind bring meer suurstof', 'The wind brings more oxygen'], [['Die wind maak die gras nat', 'The wind makes the grass wet'], ['Die wind verander gras in steenkool', 'The wind turns grass into coal'], ['Die wind verlaag die hitte', 'The wind lowers the heat']], ['Vuur het suurstof nodig.', 'A fire needs oxygen.']),
    q(5, ['Volg die energie in ’n taxi se petrol terug na die oorsprong.', 'Trace the energy in a taxi’s petrol back to its source.'], ['Petrol ← ru-olie ← klein see-organismes ← die son', 'Petrol ← crude oil ← tiny sea creatures ← the Sun'], [['Petrol ← die maan ← die son ← ru-olie', 'Petrol ← the Moon ← the Sun ← crude oil'], ['Petrol ← water ← wind ← sand', 'Petrol ← water ← wind ← sand'], ['Petrol ← gepompte water ← sterk wind ← droë woestynsand', 'Petrol ← pumped water ← strong wind ← dry desert sand']], ['Alle energie op aarde begin by die son.', 'All energy on Earth begins at the Sun.']),
    q(5, ['Pieter sê hout is beter as steenkool omdat dit makliker aan die brand raak. Hoe evalueer jy dit?', 'Pieter says wood is better than coal because it ignites more easily. How do you evaluate this?'], ['Hout kan makliker begin, maar steenkool gee meer hitte per gram; dit hang van die werk af', 'Wood starts more easily, but coal gives more heat per gram; it depends on the job'], [['Hy is reg: wat makliker brand, is altyd die beter brandstof, ongeag die werk wat dit moet doen', 'He is right: whatever burns more easily is always the better fuel, whatever the job'], ['Hy is verkeerd: hout brand glad nie', 'He is wrong: wood does not burn at all'], ['Dit kan nie vergelyk word nie, want hout is ’n plant', 'It cannot be compared, because wood is a plant']], ['Beide eienskappe tel: ontsteking en hitte-opbrengs.', 'Both properties count: ease of ignition and heat output.']),
    q(5, ['Hoekom moet die water se hoeveelheid in al die toetse dieselfde wees?', 'Why must the amount of water be the same in all the tests?'], ['Sodat ’n verskil in temperatuurstyging net van die brandstof kom', 'So that a difference in temperature rise comes only from the fuel'], [['Sodat die water vinniger kook', 'So the water boils faster'], ['Sodat al die water vinniger kook en die hele toets gouer klaar kan wees', 'So that all the water boils faster and the test is finished sooner'], ['Dit maak nie saak nie', 'It does not matter']], ['Meer water sou minder styg met dieselfde hitte.', 'More water would rise less with the same heat.']),
  ],
};

export const UNITS_SCIENCE30: Unit[] = [U1, U2, U3, U4];
