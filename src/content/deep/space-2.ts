import { B, type Ask, type Diagram, type Page, type Unit } from './kit';

type P2 = [string, string];
const A = (hard: Ask['hard'], q: P2, a: P2, w: [P2, P2, P2], why: P2, pic?: string): Ask => ({
  q: B(q[0], q[1]),
  a: B(a[0], a[1]),
  wrong: [B(w[0][0], w[0][1]), B(w[1][0], w[1][1]), B(w[2][0], w[2][1])],
  why: B(why[0], why[1]),
  hard,
  ...(pic ? { pic } : {}),
});
const P = (title: P2, text: P2, extra: { pic?: string; diagram?: Diagram; fun?: P2 } = {}): Page => ({
  title: B(title[0], title[1]),
  text: B(text[0], text[1]),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
  ...(extra.fun ? { fun: B(extra.fun[0], extra.fun[1]) } : {}),
});
const D = (svg: string, parts: Array<[string, number, number, P2, P2]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, n, i]) => ({ id, x, y, name: B(n[0], n[1]), info: B(i[0], i[1]) })),
});

const U8: Unit = {
  id: 'space-small-bodies',
  title: B('Dwergplanete, asteroïdes, komete en meteore', 'Dwarf planets, asteroids, comets and meteors'),
  blurb: B('Klein rotse en ysballe wat die sonnestelsel vol maak.', 'The small rocks and ice balls that fill the solar system.'),
  pic: 'comet',
  ages: ['9-11'],
  caps: [{ grade: 6, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Solar System (dwarf planets, asteroid belt)' }],
  pages: [
    P(
      ['Dwergplanete', 'Dwarf planets'],
      [
        'In 2006 het sterrekundiges besluit dat ’n planeet drie dinge moet doen: om die Son wentel, rond wees en sy wentelbaan skoongemaak het van ander groot voorwerpe. ’n Dwergplaneet is rond en wentel om die Son, maar het sy wentelbaan nie skoongemaak nie. Pluto, in 1930 ontdek, was eers ’n planeet, maar is nou ’n dwergplaneet. Ander is Ceres, Eris, Haumea en Makemake.',
        'In 2006 astronomers decided that a planet must do three things: orbit the Sun, be round, and have cleared its orbit of other large objects. A dwarf planet is round and orbits the Sun, but has not cleared its orbit. Pluto, discovered in 1930, was once a planet but is now a dwarf planet. Others are Ceres, Eris, Haumea and Makemake.',
      ],
      { pic: 'globe-with-meridians', fun: ['Pluto is kleiner as ons Maan en een jaar daar is 248 Aarde-jare.', 'Pluto is smaller than our Moon and one year there is 248 Earth years.'] },
    ),
    P(
      ['Asteroïdes', 'Asteroids'],
      [
        'Asteroïdes is rotse en metaal wat oorgebly het van die tyd toe die sonnestelsel 4,6 miljard jaar gelede gevorm het. Die meeste is in die asteroïdegordel tussen Mars en Jupiter. Daar is miljoene, maar hulle is baie ver van mekaar, so ruimtetuie vlieg veilig deur. Almal saam is ligter as die Maan. Die grootste, Ceres, is ongeveer 940 km wyd en is ’n dwergplaneet.',
        'Asteroids are rocks and metal left over from when the solar system formed 4.6 billion years ago. Most are in the asteroid belt between Mars and Jupiter. There are millions, but they are very far apart, so spacecraft fly through safely. All of them together weigh less than the Moon. The biggest, Ceres, is about 940 km wide and is a dwarf planet.',
      ],
      { pic: 'meteor' },
    ),
    P(
      ['Komete', 'Comets'],
      [
        '’n Komeet is ’n “vuil sneeubal” van ys, stof en rots. Sy baan is lank en plat. Naby die Son verdamp die ys en vorm ’n gloeiende wolk en twee stertte. Die sterte wys altyd weg van die Son, ook wanneer die komeet wegbeweeg. Halley se komeet kom elke 76 jaar terug; die laaste keer was 1986.',
        'A comet is a “dirty snowball” of ice, dust and rock. Its orbit is long and flat. Near the Sun the ice evaporates and forms a glowing cloud and two tails. The tails always point away from the Sun, even when the comet is moving away. Halley’s comet returns every 76 years; the last time was 1986.',
      ],
      {
        diagram: D(
          `<ellipse cx="230" cy="150" rx="160" ry="60" fill="none" stroke="#bbb" stroke-width="2" stroke-dasharray="5 5"/>
<circle cx="82" cy="150" r="18" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<path d="M127 104 Q150 70 205 38 Q170 80 133 110z" fill="#f5d98a" opacity="0.85"/>
<path d="M127 104 L190 38 L178 52 L132 108z" fill="#8fc7f0" opacity="0.8"/>
<circle cx="127" cy="104" r="9" fill="#e6f4ff" stroke="#333" stroke-width="2"/>
<circle cx="127" cy="104" r="4" fill="#6b6b78"/>
<circle cx="388" cy="152" r="6" fill="#e6f4ff" stroke="#333" stroke-width="2"/>`,
          [
            ['sun', 82, 150, ['Die Son', 'The Sun'], ['Sy hitte laat die komeet se ys verdamp.', 'Its heat makes the comet’s ice evaporate.']],
            ['head', 127, 104, ['Komeetkop', 'Comet head'], ['Die vaste kern van ys en rots met ’n gloeiende wolk daarom.', 'The solid nucleus of ice and rock with a glowing cloud around it.']],
            ['tail', 160, 70, ['Sterte', 'Tails'], ['Een stert van stof (geel) en een van gas (blou). Beide wys weg van die Son.', 'One tail of dust (yellow) and one of gas (blue). Both point away from the Sun.']],
            ['orbit', 230, 90, ['Wentelbaan', 'Orbit'], ['Lank en plat: die komeet kom naby die Son en gaan dan baie ver weg.', 'Long and flat: the comet comes near the Sun and then goes very far away.']],
            ['far', 388, 152, ['Ver van die Son', 'Far from the Sun'], ['Hier is dit koud: ’n bevrore bal sonder stert.', 'Here it is cold: a frozen ball with no tail.']],
          ],
        ),
      },
    ),
    P(
      ['Meteoroïdes, meteore en meteoriete', 'Meteoroids, meteors and meteorites'],
      [
        'Klein rotsstukkies in die ruimte heet meteoroïdes. Wanneer een teen 11 tot 72 km/s in ons lug storm, verhit dit en gloei as ’n streep lig: ’n meteoor of “verskietende ster”. As ’n stuk die grond bereik, is dit ’n meteoriet. ’n Meteoorreën sien ons wanneer die Aarde deur stof van ’n komeet beweeg.',
        'Small bits of rock in space are called meteoroids. When one rushes into our air at 11 to 72 km/s, it heats up and glows as a streak of light: a meteor or “shooting star”. If a piece reaches the ground, it is a meteorite. We see a meteor shower when the Earth moves through dust left by a comet.',
      ],
      { pic: 'shooting-star', fun: ['Die Hoba-meteoriet in Namibië weeg ongeveer 60 ton: die grootste enkele meteoriet wat ooit gevind is.', 'The Hoba meteorite in Namibia weighs about 60 tonnes: the largest single meteorite ever found.'] },
    ),
    P(
      ['Rotse wat die Aarde tref', 'Rocks that hit the Earth'],
      [
        'Die Aarde word ook getref, maar weer en wind, water en lewe vee die meeste krake uit. Ongeveer 66 miljoen jaar gelede het ’n asteroïde van omtrent 10 km die dinosourusse se wêreld verander. In die Vrystaat lê die Vredefortkoepel, die res van die grootste bekende inslag op Aarde, ongeveer 2 miljard jaar gelede. Dit is ’n Wêrelderfenisgebied.',
        'The Earth is hit too, but weather, wind, water and life wipe out most craters. About 66 million years ago an asteroid of about 10 km changed the dinosaurs’ world. In the Free State lies the Vredefort Dome, the remains of the largest known impact on Earth, about 2 billion years ago. It is a World Heritage Site.',
      ],
      { pic: 'volcano' },
    ),
  ],
  asks: [
    A(1, ['Watter een is ’n dwergplaneet?', 'Which one is a dwarf planet?'], ['Pluto', 'Pluto'], [['Mars', 'Mars'], ['Titan', 'Titan'], ['Halley', 'Halley']], ['Pluto is in 2006 as dwergplaneet geklassifiseer.', 'Pluto was classed as a dwarf planet in 2006.']),
    A(1, ['Wat is ’n komeet?', 'What is a comet?'], ['’n Bal van ys, stof en rots', 'A ball of ice, dust and rock'], [['’n Klein ster ver van die Son', 'A small star far from the Sun'], ['’n Wolk gloeiende gas in die ruimte', 'A cloud of glowing gas in space'], ['’n Maan wat om Jupiter wentel', 'A moon that circles Jupiter']], ['Dit word ’n vuil sneeubal genoem.', 'It is called a dirty snowball.']),
    A(1, ['Waar lê die asteroïdegordel?', 'Where is the asteroid belt?'], ['Tussen Mars en Jupiter', 'Between Mars and Jupiter'], [['Tussen Venus en die Aarde', 'Between Venus and the Earth'], ['Ver anderkant Neptunus', 'Far beyond Neptune’s orbit'], ['Naby die Son', 'Next to the Sun']], ['Dit skei die klipperige planete van die reuse.', 'It separates the rocky planets from the giants.']),
    A(1, ['Wat is ’n meteoor?', 'What is a meteor?'], ['’n Ligstreep wanneer ’n rots verbrand', 'A streak of light as a rock burns up'], [['’n Rots wat op die droë grond naby lê', 'A rock lying on the dry ground nearby'], ['’n Klein planeet baie ver van die Son', 'A small planet far from the Sun'], ['’n Gloeiende wolk van vulkaniese as', 'A glowing cloud of volcanic ash']], ['Die streep word ook ’n verskietende ster genoem.', 'The streak is also called a shooting star.']),
    A(2, ['Wat is ’n meteoriet?', 'What is a meteorite?'], ['’n Ruimterots wat die grond bereik het', 'A space rock that reached the ground'], [['’n Rots wat nog in die asteroïdegordel dryf', 'A rock still floating in the asteroid belt'], ['Die gloeiende stert van ’n komeet', 'The glowing tail of a comet'], ['’n Helder ligstreep in die naghemel', 'A bright streak of light in the night sky']], ['Meteoroïde in die ruimte, meteoor in die lug, meteoriet op die grond.', 'Meteoroid in space, meteor in the air, meteorite on the ground.']),
    A(2, ['Wat is waar van elke dwergplaneet?', 'What is true of every dwarf planet?'], ['Dit is rond en wentel om die Son', 'It is round and orbits the Sun'], [['Dit het ’n dik stel ringe', 'It has a thick set of rings'], ['Dit is ’n groot maan van ’n reuseplaneet', 'It is a large moon of a giant planet'], ['Dit bestaan meestal uit gas en ys', 'It is made mostly of gas and ice']], ['Maar dit het sy wentelbaan nie skoongemaak nie.', 'But it has not cleared its orbit.']),
    A(2, ['Waarheen wys ’n komeet se sterte?', 'Which way do a comet’s tails point?'], ['Weg van die Son', 'Away from the Sun'], [['Na die Son toe', 'Towards the Sun'], ['Altyd agter die komeet', 'Always behind the comet'], ['Na die Aarde toe', 'Towards the Earth']], ['Sonlig en sonwind blaas die sterte weg.', 'Sunlight and the solar wind blow the tails away.']),
    A(2, ['Wat is Ceres?', 'What is Ceres?'], ['’n Dwergplaneet tussen asteroïdes', 'A dwarf planet among asteroids'], [['’n Klein maan wat om Mars wentel', 'A small moon that circles Mars'], ['’n Komeet met ’n baie lang stert', 'A comet with a very long tail'], ['’n Ster langs die asteroïdegordel', 'A star beside the asteroid belt']], ['Ceres is die grootste voorwerp in die gordel.', 'Ceres is the largest object in the belt.']),
    A(2, ['Waaruit bestaan asteroïdes hoofsaaklik?', 'What are asteroids mainly made of?'], ['Rots en metaal', 'Rock and metal'], [['Ys en bevrore gasse', 'Ice and frozen gases'], ['Warm gas en vuur', 'Hot gas and fire'], ['Vloeibare water en modder', 'Liquid water and mud']], ['Komete het baie ys; asteroïdes meer rots.', 'Comets have a lot of ice; asteroids more rock.']),
    A(2, ['Hoe gereeld kom Halley se komeet terug?', 'How often does Halley’s comet return?'], ['Elke 76 jaar', 'Every 76 years'], [['Elke jaar', 'Every year'], ['Elke 7 jaar', 'Every 7 years'], ['Elke 760 jaar', 'Every 760 years']], ['Dit was laas in 1986 sigbaar.', 'It was last seen in 1986.']),
    A(3, ['Hoekom kry ’n komeet ’n stert naby die Son?', 'Why does a comet grow a tail near the Sun?'], ['Die Son se hitte laat sy ys verdamp', 'The Sun’s heat makes its ice evaporate'], [['Dit brand brandstof soos ’n klein vuurpyl', 'It burns fuel like a small rocket'], ['Dit sleep ’n lang draad agter hom aan', 'It drags a long thread behind it'], ['Die Aarde se swaartekrag trek dit uit', 'The Earth’s gravity pulls the tail out']], ['Die gas en stof vorm die stertte.', 'The gas and dust form the tails.']),
    A(3, ['Hoekom gloei ’n meteoor?', 'Why does a meteor glow?'], ['Dit is vinnig en word deur lug verhit', 'It is fast and heated by the air'], [['Dit is ’n klein ster wat ver weg brand', 'It is a tiny star burning far away'], ['Dit weerkaats die lig van die Maan', 'It reflects the light of the Moon'], ['Dit is ’n bal van lewende vuur', 'It is a ball made of living fire']], ['Die vinnige beweging pers en verhit die lug.', 'The fast movement squeezes and heats the air.']),
    A(3, ['Hoekom is Pluto in 2006 ’n dwergplaneet gemaak?', 'Why was Pluto made a dwarf planet in 2006?'], ['Sy wentelbaan is nie skoongemaak nie', 'It has not cleared its orbit'], [['Dit is te klein en glad nie rond nie', 'It is too small and not round at all'], ['Dit wentel glad nie om die Son heen nie', 'It does not orbit the Sun at all'], ['Dit is veel te naby aan die Son om te wentel', 'It is much too close to the Sun to orbit']], ['Daar is baie ander voorwerpe in sy gebied.', 'There are many other objects in its region.']),
    A(3, ['Wat is die Vredefortkoepel?', 'What is the Vredefort Dome?'], ['’n Reuse-inslagterrein in die Vrystaat', 'A giant impact site in the Free State'], [['’n Ou vulkaan in KwaZulu-Natal se heuwels', 'An old volcano in KwaZulu-Natal’s hills'], ['’n Groot meteoriet wat in Namibië lê', 'A huge meteorite lying in Namibia'], ['’n Groot teleskoopkoepel in die Karoo', 'A giant telescope dome in the Karoo']], ['Dit is ongeveer 2 miljard jaar oud.', 'It is about 2 billion years old.']),
    A(3, ['Wat veroorsaak ’n meteoorreën?', 'What causes a meteor shower?'], ['Die Aarde gaan deur ’n komeet se stof', 'Earth passes through a comet’s dust'], [['Regte sterre wat uit die naghemel val', 'Real stars falling out of the night sky'], ['Die Maan wat stadig in stukke breek', 'The Moon slowly breaking into pieces'], ['Wolke wat hoog in die atmosfeer bots', 'Clouds colliding high in the atmosphere']], ['Elke stofkorrel brand as ’n meteoor op.', 'Each dust grain burns up as a meteor.']),
    A(3, ['Hoekom sien ons op die Aarde minder krake as op die Maan?', 'Why do we see fewer craters on Earth than on the Moon?'], ['Weer, water en lewe vee hulle weg', 'Weather, water and life wipe them out'], [['Die Aarde word nooit deur rotse getref nie', 'The Earth is never hit by space rocks'], ['Die Aarde is te groot om gekrater te word', 'The Earth is too big to be cratered'], ['Die Maan trek al die ruimterotse na hom', 'The Moon pulls in all the space rocks']], ['Op die Maan is daar geen weer nie.', 'On the Moon there is no weather.']),
    A(4, ['Halley se komeet was in 1986 sigbaar en kom elke 76 jaar terug. Wanneer sien ons hom weer?', 'Halley’s comet was seen in 1986 and returns every 76 years. When will we see it again?'], ['Omtrent 2060', 'Around 2060'], [['Omtrent 2030', 'Around 2030'], ['Omtrent 2090', 'Around 2090'], ['Omtrent 2160', 'Around 2160']], ['1986 + 76 = 2062.', '1986 + 76 = 2062.']),
    A(4, ['Pluto is in 1930 ontdek en sy jaar is 248 Aarde-jare. Hoeveel van een wentelbaan het hy sedertdien voltooi (tot 2026)?', 'Pluto was discovered in 1930 and its year is 248 Earth years. How much of one orbit has it completed since then (up to 2026)?'], ['Minder as die helfte', 'Less than half'], [['Presies een wentelbaan', 'Exactly one orbit'], ['Meer as twee wentelbane', 'More than two orbits'], ['Amper drie kwart', 'Almost three quarters']], ['96 jaar ÷ 248 is ongeveer 0,4.', '96 years ÷ 248 is about 0.4.']),
    A(4, ['’n Komeet het pas verby die Son gevlieg en beweeg nou terug na buite. Waarheen wys sy stert?', 'A comet has just swung past the Sun and is now moving back outwards. Which way does its tail point?'], ['Vorentoe, in die rigting waarin hy beweeg', 'Forwards, in the direction it is moving'], [['Agtertoe, soos stof agter ’n bewegende kar', 'Backwards, like dust behind a moving car'], ['Na die Son toe, deur swaartekrag getrek', 'Towards the Sun, pulled by gravity'], ['Hy het ná die swaai nie meer ’n stert nie', 'It no longer has a tail after the swing']], ['Die stert wys altyd weg van die Son, dus loop dit voor die komeet uit.', 'The tail always points away from the Sun, so it runs ahead of the comet.']),
    A(4, ['’n Meteoroïde val teen 20 km/s oor 100 km deur ons lug. Hoe lank neem dit?', 'A meteoroid falls at 20 km/s through 100 km of our air. How long does it take?'], ['Ongeveer 5 sekondes', 'About 5 seconds'], [['Ongeveer 5 minute', 'About 5 minutes'], ['Ongeveer 0,5 sekondes', 'About 0.5 seconds'], ['Ongeveer 5 uur', 'About 5 hours']], ['100 ÷ 20 = 5.', '100 ÷ 20 = 5.']),
    A(4, ['Die asteroïdegordel het miljoene rotse. Hoekom vlieg ruimtetuie tog veilig daardeur?', 'The asteroid belt has millions of rocks. Why do spacecraft still fly through it safely?'], ['Die rotse is baie ver uitmekaar', 'The rocks are very far apart'], [['Die rotse is almal klein sneeuballe', 'The rocks are all small snowballs'], ['Die rotse beweeg nie', 'The rocks do not move'], ['Ruimtetuie is te vinnig vir hulle', 'Spacecraft are too fast for them']], ['Die gordel is meestal leë ruimte.', 'The belt is mostly empty space.']),
    A(5, ['Hoekom help ’n meteoriet wetenskaplikes om die vroeë sonnestelsel te leer ken?', 'Why does a meteorite help scientists to learn about the early solar system?'], ['Dit is ’n byna onveranderde oorblyfsel van die begin', 'It is a leftover from the start, barely changed'], [['Dit kom van ’n ander sonnestelsel ver weg', 'It comes from another solar system far away'], ['Dit bestaan uit gewone rots van die Aarde se buitenste kors', 'It is made of ordinary rock from the Earth’s crust'], ['Dit is baie jonk en eers onlangs gevorm', 'It is very young and formed only recently']], ['Asteroïdes het sedert 4,6 miljard jaar gelede min verander.', 'Asteroids have changed little since 4.6 billion years ago.']),
    A(5, ['’n Ronde voorwerp van 1 500 km wentel om die Son tussen duisende soortgelyke voorwerpe. Wat is dit?', 'A round object of 1 500 km orbits the Sun among thousands of similar objects. What is it?'], ['’n Ronde dwergplaneet', 'A round dwarf planet'], [['’n Volwaardige planeet', 'A full-size planet'], ['’n Reuse-komeet met ’n stert', 'A giant comet with a tail'], ['’n Maan van ’n naburige planeet', 'A moon of a nearby planet']], ['Dit is rond, maar het nie sy wentelbaan skoongemaak nie.', 'It is round, but has not cleared its orbit.']),
    A(5, ['Hoekom kan ’n meteoroïde so groot soos ’n sandkorrel ’n helder meteoor maak?', 'Why can a meteoroid as small as a grain of sand make a bright meteor?'], ['Dit is so vinnig dat dit baie energie dra', 'It moves so fast it carries lots of energy'], [['Sandkorrels het ’n brandstof wat in lug ontplof', 'Sand grains hide a fuel that explodes in air'], ['Dit is baie warm in die ruimte naby die Aarde', 'It is very hot in space near the Earth'], ['Die lug by die Aarde is dun, koud en stil', 'The air near the Earth is thin, cold and still']], ['Beweging (spoed) dra energie; teen 20 km/s is dit baie.', 'Motion (speed) carries energy; at 20 km/s that is a lot.']),
  ],
};

const U9: Unit = {
  id: 'space-gravity-orbits',
  title: B('Swaartekrag en wentelbane', 'Gravity and orbits'),
  blurb: B('Hoekom val ’n bal, maar val die Maan nie af nie?', 'Why does a ball fall, but the Moon does not?'),
  pic: 'balance-scale',
  ages: ['9-11'],
  pages: [
    P(
      ['Wat is swaartekrag?', 'What is gravity?'],
      [
        'Swaartekrag is die krag waarmee alles met massa aan alles anders trek. Hoe groter die massa, hoe sterker die trek. Hoe nader jy aan die middel van ’n wêreld is, hoe sterker is dit: twee keer so ver beteken vier keer so swak. Die Aarde trek alles na sy middel, daarom val ’n bal. Swaartekrag hou ook die Maan en die planete in hul wentelbane.',
        'Gravity is the force by which everything with mass pulls on everything else. The bigger the mass, the stronger the pull. The closer you are to the centre of a world, the stronger it is: twice as far means four times weaker. The Earth pulls everything towards its centre, which is why a ball falls. Gravity also holds the Moon and the planets in their orbits.',
      ],
      { pic: 'balance-scale', fun: ['Sonder lug val alle voorwerpe ewe vinnig: in 1971 het ’n ruimtevaarder op die Maan ’n hamer en ’n veer gelyk laat val.', 'Without air all objects fall at the same rate: in 1971 an astronaut on the Moon dropped a hammer and a feather together.'] },
    ),
    P(
      ['Massa en gewig', 'Mass and weight'],
      [
        'Massa is hoeveel stof in iets is. Ons meet dit in kilogram (kg) en dit verander nooit nie. Gewig is die krag van swaartekrag op jou massa. Ons meet gewig in newton (N), met ’n veerskaal. Op Aarde is gewig ongeveer 10 N vir elke kg. ’n Ruimtevaarder se massa bly dieselfde op die Maan, maar sy gewig is baie minder.',
        'Mass is how much matter something contains. We measure it in kilograms (kg) and it never changes. Weight is the force of gravity on your mass. We measure weight in newtons (N), with a spring scale. On Earth weight is about 10 N for every kg. An astronaut’s mass stays the same on the Moon, but his weight is much less.',
      ],
      { pic: 'balance-scale' },
    ),
    P(
      ['Jou gewig op ander wêrelde', 'Your weight on other worlds'],
      [
        'Swaartekrag verskil van wêreld tot wêreld. Vergeleke met die Aarde (1) is dit op die Maan 0,17, op Mars 0,38, op Venus 0,91 en by Jupiter se wolke 2,5. ’n Kind met ’n massa van 30 kg weeg op Aarde ongeveer 300 N. Op die Maan is dit ongeveer 50 N, op Mars 114 N en op Jupiter 750 N. Sy massa bly altyd 30 kg.',
        'Gravity differs from world to world. Compared with the Earth (1), it is 0.17 on the Moon, 0.38 on Mars, 0.91 on Venus and 2.5 at Jupiter’s clouds. A child with a mass of 30 kg weighs about 300 N on Earth. On the Moon it is about 50 N, on Mars 114 N and on Jupiter 750 N. The mass is always 30 kg.',
      ],
      { pic: 'astronaut' },
    ),
    P(
      ['Hoekom wentel dinge?', 'Why do things orbit?'],
      [
        'Stel jou voor jy skiet ’n kanonbal horisontaal van ’n berg af. Swaartekrag trek dit af, maar dit land ver weg. Skiet dit vinniger, dan land dit verder. By ongeveer 28 000 km/h val dit rondom die Aarde sonder om die grond te tref: dit is ’n wentelbaan. ’n Wentelbaan is dus aanhoudende val sywaarts. Die Maan en die ruimtestasie doen dit.',
        'Imagine firing a cannonball sideways from a mountain top. Gravity pulls it down, but it lands far away. Fire it faster, and it lands farther. At about 28 000 km/h it falls all the way around the Earth without hitting the ground: that is an orbit. An orbit is continuous falling sideways. The Moon and the space station do this.',
      ],
      {
        diagram: D(
          `<circle cx="200" cy="190" r="85" fill="#8cc4ee" stroke="#333" stroke-width="2"/>
<path d="M170 150 q20-25 45-5 q10 20-15 30 q-20 10-30-25z" fill="#9fd48a"/>
<circle cx="200" cy="190" r="92" fill="none" stroke="#7b6fd6" stroke-width="2.5" stroke-dasharray="6 4"/>
<path d="M200 98 Q240 88 255 125" fill="none" stroke="#e67e22" stroke-width="3"/>
<path d="M200 98 Q310 80 277 154" fill="none" stroke="#e67e22" stroke-width="3"/>
<rect x="188" y="90" width="22" height="9" rx="3" fill="#555" stroke="#333" stroke-width="1.5"/>
<line x1="200" y1="112" x2="200" y2="165" stroke="#c0392b" stroke-width="3"/>
<polygon points="200,172 193,160 207,160" fill="#c0392b"/>
<rect x="283" y="184" width="18" height="12" rx="2" fill="#ddd" stroke="#333" stroke-width="1.5"/>`,
          [
            ['earth', 150, 215, ['Die Aarde', 'The Earth'], ['Sy swaartekrag trek alles na sy middel.', 'Its gravity pulls everything towards its centre.']],
            ['cannon', 200, 95, ['Kanon op die berg', 'Cannon on the mountain'], ['Dit skiet die bal sywaarts.', 'It fires the ball sideways.']],
            ['slow', 234, 100, ['Stadig geskiet', 'Fired slowly'], ['Die bal val vinnig en land naby.', 'The ball falls fast and lands nearby.']],
            ['fast', 274, 103, ['Vinniger geskiet', 'Fired faster'], ['Die bal land verder weg.', 'The ball lands farther away.']],
            ['gravity', 200, 150, ['Swaartekrag', 'Gravity'], ['Die pyl wys die trek na die Aarde se middel.', 'The arrow shows the pull towards the Earth’s centre.']],
            ['orbit', 292, 190, ['Wentelbaan', 'Orbit'], ['Teen ongeveer 28 000 km/h val die bal heeltyd rondom die Aarde.', 'At about 28 000 km/h the ball keeps falling right around the Earth.']],
          ],
        ),
      },
    ),
    P(
      ['Gewigloos in die ruimte', 'Weightless in space'],
      [
        'Op die Internasionale Ruimtestasie (ongeveer 400 km hoog) is swaartekrag nog byna 90% van dié op die grond. Ruimtevaarders dryf tog, want hulle en die stasie val saam rondom die Aarde. Een rondte neem ongeveer 90 minute. Planete bly in hul wentelbane om dieselfde rede: die Son se swaartekrag trek, en hul sywaartse spoed hou hulle van val in die Son. Die Aarde self beweeg teen 30 km/s.',
        'On the International Space Station (about 400 km up) gravity is still nearly 90% of that on the ground. Astronauts float anyway, because they and the station are falling together around the Earth. One lap takes about 90 minutes. Planets stay in their orbits for the same reason: the Sun’s gravity pulls, and their sideways speed keeps them from falling into the Sun. The Earth itself moves at 30 km/s.',
      ],
      { pic: 'satellite' },
    ),
  ],
  asks: [
    A(1, ['Watter krag trek voorwerpe na die Aarde?', 'Which force pulls objects towards the Earth?'], ['Die swaartekrag', 'The force of gravity'], [['Die magnetiese krag', 'The force of magnetism'], ['Die krag van wrywing', 'The force of friction'], ['Die krag van die wind', 'The force of the wind']], ['Swaartekrag trek alles na die Aarde se middel.', 'Gravity pulls everything towards the Earth’s centre.']),
    A(1, ['In watter eenheid meet ons massa?', 'In which unit do we measure mass?'], ['Kilogram', 'Kilograms'], [['Newton (N)', 'Newtons (N)'], ['Meter per sekonde', 'Metres per second'], ['Kubieke meter', 'Cubic metres']], ['Kilogram (kg) is die eenheid van massa.', 'The kilogram (kg) is the unit of mass.']),
    A(1, ['In watter eenheid meet ons gewig?', 'In which unit do we measure weight?'], ['Newton', 'Newtons'], [['Kilogram', 'Kilograms'], ['Liter', 'Litres'], ['Graad', 'Degrees']], ['Gewig is ’n krag, en kragte meet ons in newton (N).', 'Weight is a force, and we measure forces in newtons (N).']),
    A(1, ['Wat hou die planete in hul wentelbane om die Son?', 'What keeps the planets in their orbits around the Sun?'], ['Die Son se swaartekrag', 'The Sun’s gravity'], [['Die Maan se swaartekrag', 'The Moon’s gravity'], ['Wind in die ruimte', 'Wind in space'], ['Die Aarde se magneet', 'The Earth’s magnet']], ['Die Son het byna al die massa van die sonnestelsel.', 'The Sun has almost all the mass of the solar system.']),
    A(2, ['Wat verander wanneer ’n ruimtevaarder van die Aarde na die Maan gaan?', 'What changes when an astronaut goes from the Earth to the Moon?'], ['Sy gewig', 'His weight'], [['Sy massa', 'His mass'], ['Hoeveel stof in hom is', 'How much matter is in him'], ['Sy lengte', 'His height']], ['Die Maan se swaartekrag is swakker.', 'The Moon’s gravity is weaker.']),
    A(2, ['Waar is swaartekrag sterker as op die Aarde?', 'Where is gravity stronger than on the Earth?'], ['Jupiter', 'Jupiter'], [['Die Maan', 'The Moon'], ['Mars', 'Mars'], ['Mercurius', 'Mercury']], ['By Jupiter se wolke is dit 2,5 keer sterker.', 'At Jupiter’s clouds it is 2.5 times stronger.']),
    A(2, ['Wat meet ’n veerskaal?', 'What does a spring scale measure?'], ['Gewig, wat ’n krag is', 'Weight, which is a force'], [['Massa (die hoeveelheid materie)', 'Mass (the amount of matter)'], ['Volume (die ruimte wat dit inneem)', 'Volume (the space taken up)'], ['Lengte (hoe lank dit is)', 'Length (how long it is)']], ['Die veer rek hoe meer swaartekrag trek.', 'The spring stretches the harder gravity pulls.']),
    A(2, ['Wat gebeur met swaartekrag as die massa groter word?', 'What happens to gravity if the mass gets bigger?'], ['Dit word sterker', 'It gets stronger'], [['Dit word swakker', 'It gets weaker'], ['Dit bly dieselfde', 'It stays the same'], ['Dit verdwyn', 'It disappears']], ['Groter massa trek harder.', 'A bigger mass pulls harder.']),
    A(2, ['Wat is ’n wentelbaan?', 'What is an orbit?'], ['Sywaarts val rondom ’n ander voorwerp', 'Falling sideways around another object'], [['Reguit weg van ’n planeet af vlieg', 'Flying straight away from a planet'], ['Stil in die ruimte ver van planete swewe', 'Floating still in space far from planets'], ['Vir ewig langs ’n planeet se oppervlak rol', 'Rolling along a planet’s surface forever']], ['Die voorwerp val, maar mis die grond.', 'The object falls, but misses the ground.']),
    A(2, ['Hoekom dryf ruimtevaarders in die ruimtestasie?', 'Why do astronauts float in the space station?'], ['Hulle en die stasie val saam om die Aarde', 'They and the station fall together'], [['Daar is hoog daar glad geen swaartekrag nie', 'There is no gravity at all up there'], ['Hulle is te lig om afgetrek te word', 'They are too light to be pulled down'], ['Die lug binne dra hulle opwaarts', 'The air inside carries them upwards']], ['Swaartekrag is daar nog sterk; hulle is in vrye val.', 'Gravity is still strong there; they are in free fall.']),
    A(3, ['’n Kind met massa 30 kg weeg 300 N op Aarde. Wat is sy gewig op die Maan?', 'A child of mass 30 kg weighs 300 N on Earth. What is the weight on the Moon?'], ['Omtrent 50 N', 'About 50 N'], [['Omtrent 300 N', 'About 300 N'], ['Omtrent 5 N', 'About 5 N'], ['Omtrent 1 800 N', 'About 1 800 N']], ['0,17 × 300 ≈ 50 N.', '0.17 × 300 ≈ 50 N.']),
    A(3, ['Dieselfde kind (300 N op Aarde) staan by Jupiter se wolke. Wat is die gewig?', 'The same child (300 N on Earth) stands at Jupiter’s clouds. What is the weight?'], ['750 N', '750 N'], [['120 N', '120 N'], ['300 N', '300 N'], ['2 500 N', '2 500 N']], ['2,5 × 300 = 750 N.', '2.5 × 300 = 750 N.']),
    A(3, ['Wat gebeur as jy ’n hamer en ’n veer op die Maan gelyk laat val?', 'What happens if you drop a hammer and a feather together on the Moon?'], ['Hulle land gelyk, want daar is geen lug nie', 'They land together, because there is no air'], [['Die hamer land eerste, want dit is swaarder', 'The hammer lands first, because it is heavier'], ['Die veer land eerste, want dit is ligter', 'The feather lands first, because it is lighter'], ['Albei dryf weg, want die Maan het geen swaartekrag nie', 'Both float away, because the Moon has no gravity']], ['Sonder lug val alles ewe vinnig.', 'Without air everything falls at the same rate.']),
    A(3, ['Wat gebeur as jy ’n kanonbal vinniger skiet?', 'What happens if you fire the cannonball faster?'], ['Dit land verder weg', 'It lands farther away'], [['Dit land nader', 'It lands closer'], ['Dit land op dieselfde plek', 'It lands in the same place'], ['Dit val nooit nie', 'It never falls']], ['By ongeveer 28 000 km/h mis dit die grond heeltemal.', 'At about 28 000 km/h it misses the ground completely.']),
    A(3, ['’n Seun het ’n massa van 40 kg op Aarde. Wat is sy massa op Mars?', 'A boy has a mass of 40 kg on Earth. What is his mass on Mars?'], ['40 kg', '40 kg'], [['15 kg', '15 kg'], ['105 kg', '105 kg'], ['0 kg', '0 kg']], ['Massa verander nie van plek tot plek nie.', 'Mass does not change from place to place.']),
    A(3, ['Watter sin is korrek?', 'Which sentence is correct?'], ['My massa is 40 kg; my gewig is omtrent 400 N', 'My mass is 40 kg; my weight is about 400 N'], [['My gewig is 40 kg en my massa is omtrent 400 N', 'My weight is 40 kg and my mass is about 400 N'], ['My massa en my gewig is albei omtrent 40 kg', 'My mass and my weight are both about 40 kg'], ['My massa is 400 N en my gewig is omtrent 40 N', 'My mass is 400 N and my weight is about 40 N']], ['Massa in kg; gewig in N (omtrent 10 × die massa).', 'Mass in kg; weight in N (about 10 × the mass).']),
    A(4, ['’n Volwassene met massa 60 kg (600 N op Aarde) staan op Mars. Wat is die gewig?', 'An adult of mass 60 kg (600 N on Earth) stands on Mars. What is the weight?'], ['Omtrent 228 N', 'About 228 N'], [['Omtrent 600 N', 'About 600 N'], ['Omtrent 60 N', 'About 60 N'], ['Omtrent 1 580 N', 'About 1 580 N']], ['0,38 × 600 = 228.', '0.38 × 600 = 228.']),
    A(4, ['Swaartekrag by Jupiter is 2,5 en by Mars 0,38. Ongeveer hoeveel keer swaarder is jy by Jupiter?', 'Gravity at Jupiter is 2.5 and at Mars 0.38. About how many times heavier are you at Jupiter?'], ['Omtrent 6,6 keer', 'About 6.6 times'], [['Omtrent 2 keer', 'About 2 times'], ['Omtrent 66 keer', 'About 66 times'], ['Omtrent 0,15 keer', 'About 0.15 times']], ['2,5 ÷ 0,38 is omtrent 6,6.', '2.5 ÷ 0.38 is about 6.6.']),
    A(4, ['As jy twee keer so ver van die Aarde se middel af is, hoe sterk is swaartekrag?', 'If you are twice as far from the Earth’s centre, how strong is gravity?'], ['Een kwart so sterk', 'One quarter as strong'], [['Half so sterk soos tevore', 'Half as strong as before'], ['Twee keer so sterk soos tevore', 'Twice as strong as before'], ['Presies dieselfde as tevore', 'Exactly the same as before']], ['Twee keer so ver beteken vier keer so swak.', 'Twice as far means four times weaker.']),
    A(4, ['Die ruimtestasie neem 90 minute vir een rondte. Hoeveel rondtes per dag?', 'The space station takes 90 minutes for one lap. How many laps per day?'], ['16', '16'], [['4', '4'], ['24', '24'], ['90', '90']], ['24 × 60 = 1 440 minute; 1 440 ÷ 90 = 16.', '24 × 60 = 1 440 minutes; 1 440 ÷ 90 = 16.']),
    A(4, ['Die Aarde beweeg teen 30 km/s om die Son. Hoe ver beweeg hy in een minuut?', 'The Earth moves at 30 km/s around the Sun. How far does it move in one minute?'], ['1 800 km', '1 800 km'], [['30 km', '30 km'], ['180 km', '180 km'], ['18 000 km', '18 000 km']], ['30 × 60 = 1 800.', '30 × 60 = 1 800.']),
    A(5, ['Jupiter het 318 keer die Aarde se massa, maar swaartekrag by sy wolke is net 2,5 keer. Wat verduidelik dit?', 'Jupiter has 318 times the Earth’s mass, but gravity at its clouds is only 2.5 times. What explains this?'], ['Die wolke is 11 keer verder van sy middel af', 'The clouds are 11 times farther from its centre'], [['Gas weeg byna niks, so massa tel amper nie', 'Gas weighs almost nothing, so mass hardly counts'], ['Jupiter draai so vinnig dat swaartekrag weggegooi word', 'Jupiter spins so fast that it flings gravity off'], ['Die Son se trek kanselleer meeste van Jupiter se swaartekrag', 'The Sun’s pull cancels most of Jupiter’s gravity']], ['318 ÷ (11 × 11) = ongeveer 2,6.', '318 ÷ (11 × 11) = about 2.6.']),
    A(5, ['As die Aarde se swaartekrag skielik verdwyn, wat doen die ruimtestasie?', 'If the Earth’s gravity suddenly vanished, what would the space station do?'], ['Reguit wegvlieg teen dieselfde spoed', 'Fly off straight at the same speed'], [['Reguit af na die Aarde val, baie vinnig', 'Fall straight down to the Earth quickly'], ['Stop en onbeweeglik daar bly hang', 'Stop and hang still where it is'], ['In ’n kleiner, nouer lus om die Aarde draai', 'Circle the Earth in a smaller, tighter loop']], ['Sy sywaartse spoed bly; niks buig sy pad nie.', 'Its sideways speed stays; nothing bends its path.']),
    A(5, ['Mars het ongeveer ’n tiende van die Aarde se massa, maar swaartekrag van 0,38. Hoekom nie 0,1 nie?', 'Mars has about a tenth of the Earth’s mass, but gravity of 0.38. Why not 0.1?', ], ['Mars is kleiner; jy is nader aan sy middel', 'Mars is smaller; you are nearer its centre'], [['Mars se lug is so dik dat dit harder trek', 'Mars’s air is so thick that it pulls harder'], ['Mars draai agteruit, wat ekstra trek byvoeg', 'Mars spins backwards, which adds extra pull'], ['Mars het twee ringe wat ekstra trek byvoeg', 'Mars has two rings that add extra pull']], ['Nader aan die middel beteken ’n sterker trek.', 'Closer to the centre means a stronger pull.']),
  ],
};

const U10: Unit = {
  id: 'space-stars',
  title: B('Sterre: kleure, helderheid en lewensloop', 'Stars: colours, brightness and life cycle'),
  blurb: B('Hoe ’n ster gebore word, skyn en sterf.', 'How a star is born, shines and dies.'),
  pic: 'glowing-star',
  ages: ['9-11'],
  caps: [{ grade: 4, term: 4, subject: 'Natural Sciences and Technology', topic: 'Planet Earth and Beyond: The Sun (the nearest star)' }],
  pages: [
    P(
      ['Wat is ’n ster?', 'What is a star?'],
      [
        'Sterre is reuse bal gas, meestal waterstof en helium, wat self lig maak deur kernsametsmelting. Ons Son is net die naaste ster. Ander sterre lyk soos kolletjies omdat hulle so ver is. Hulle verskil baie in grootte: van klein rooi dwerge tot reuse en superreuse soos Betelgeuse, wat honderde kere wyer as die Son is.',
        'Stars are giant balls of gas, mostly hydrogen and helium, that make their own light by nuclear fusion. Our Sun is just the nearest star. Other stars look like dots because they are so far away. They differ greatly in size: from small red dwarfs to giants and supergiants such as Betelgeuse, which is hundreds of times wider than the Sun.',
      ],
      { pic: 'glowing-star' },
    ),
    P(
      ['Kleur en temperatuur', 'Colour and temperature'],
      [
        'Die kleur van ’n ster wys hoe warm dit is. Rooi sterre is die koelste (omtrent 3 000 °C), dan kom oranje, geel (ons Son, 5 500 °C), wit, en blou sterre is die warmste: tot meer as 30 000 °C. Dit is die teenoorgestelde van wat baie mense dink! In Orion is Betelgeuse rooi en Rigel blouwit.',
        'The colour of a star shows how hot it is. Red stars are the coolest (about 3 000 °C), then come orange, yellow (our Sun, 5 500 °C), white, and blue stars are the hottest: over 30 000 °C. That is the opposite of what many people think! In Orion, Betelgeuse is red and Rigel is blue-white.',
      ],
      { pic: 'thermometer', fun: ['Ons kan die kleure met die blote oog sien as ons mooi kyk: Betelgeuse is rooierig en Rigel is blouwit.', 'We can see the colours with the naked eye if we look carefully: Betelgeuse is reddish and Rigel is blue-white.'] },
    ),
    P(
      ['Hoe helder lyk ’n ster?', 'How bright does a star look?'],
      [
        'Hoe helder ’n ster lyk, hang van twee dinge af: hoeveel lig dit werklik uitstraal, en hoe ver dit is. ’n Baie helder ster kan dof lyk as dit baie ver is. ’n Dowwe ster kan helder lyk as dit naby is. Die Son lyk die helderste omdat hy ons naaste ster is. Sirius is die helderste ster in ons naghemel.',
        'How bright a star looks depends on two things: how much light it really gives out, and how far away it is. A very bright star can look faint if it is very far away. A dim star can look bright if it is close. The Sun looks brightest because it is our nearest star. Sirius is the brightest star in our night sky.',
      ],
      { pic: 'night-with-stars' },
    ),
    P(
      ['Die lewe van ’n ster', 'The life of a star'],
      [
        'Sterre word gebore in ’n newel: ’n wolk van gas en stof. Swaartekrag pers dit saam tot ’n warm protoster. Wanneer sametsmelting begin, is dit ’n ster wat die meeste van sy lewe stabiel skyn. ’n Ster soos die Son raak later ’n rooi reus en dan ’n wit dwerg. ’n Baie swaar ster raak ’n superreus en ontplof as ’n supernova, en laat ’n neutronster of swart gat.',
        'Stars are born in a nebula: a cloud of gas and dust. Gravity squeezes it into a hot protostar. When fusion starts, it is a star that shines steadily for most of its life. A star like the Sun later becomes a red giant and then a white dwarf. A very heavy star becomes a supergiant and explodes as a supernova, leaving a neutron star or a black hole.',
      ],
      {
        diagram: D(
          `<g fill="#d9a6e0" stroke="#333" stroke-width="2"><circle cx="30" cy="150" r="20"/><circle cx="50" cy="138" r="18"/><circle cx="52" cy="162" r="17"/></g>
<line x1="72" y1="150" x2="94" y2="150" stroke="#555" stroke-width="2.5"/><polygon points="98,150 92,153 92,147" fill="#555"/>
<circle cx="115" cy="150" r="13" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<line x1="132" y1="142" x2="164" y2="95" stroke="#555" stroke-width="2.5"/><polygon points="166,92 165,99 160,95" fill="#555"/>
<line x1="132" y1="158" x2="164" y2="205" stroke="#555" stroke-width="2.5"/><polygon points="166,208 160,205 165,201" fill="#555"/>
<circle cx="200" cy="70" r="28" fill="#f28a6b" stroke="#333" stroke-width="2"/>
<line x1="232" y1="70" x2="304" y2="70" stroke="#555" stroke-width="2.5"/><polygon points="308,70 302,73 302,67" fill="#555"/>
<circle cx="325" cy="70" r="9" fill="#f4f8ff" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="230" r="36" fill="#e0503f" stroke="#333" stroke-width="2"/>
<line x1="240" y1="230" x2="278" y2="230" stroke="#555" stroke-width="2.5"/><polygon points="282,230 276,233 276,227" fill="#555"/>
<polygon points="315,200 320,217 336,209 328,225 345,230 328,235 336,251 320,243 315,260 310,243 294,251 302,235 285,230 302,225 294,209 310,217" fill="#ffc83d" stroke="#333" stroke-width="2"/>
<line x1="348" y1="230" x2="364" y2="230" stroke="#555" stroke-width="2.5"/><polygon points="368,230 362,233 362,227" fill="#555"/>
<circle cx="385" cy="230" r="10" fill="#222" stroke="#333" stroke-width="2"/>`,
          [
            ['nebula', 40, 150, ['Newel', 'Nebula'], ['’n Wolk van gas en stof waarin sterre gebore word.', 'A cloud of gas and dust in which stars are born.']],
            ['main', 115, 150, ['Hoofreeksster', 'Main-sequence star'], ['Stabiele sametsmelting van waterstof: die lang volwasse lewe.', 'Steady fusion of hydrogen: the long, adult life.']],
            ['giant', 200, 70, ['Rooi reus', 'Red giant'], ['Ster soos die Son raak groot en rooi teen die einde.', 'A Sun-like star becomes big and red near the end.']],
            ['dwarf', 325, 70, ['Wit dwerg', 'White dwarf'], ['Ongeveer so groot soos die Aarde, maar baie dig; dit koel stadig af.', 'About as big as the Earth, but very dense; it cools slowly.']],
            ['super', 200, 230, ['Rooi superreus', 'Red supergiant'], ['’n Baie swaar ster se opgeswelde laaste fase.', 'The swollen final phase of a very heavy star.']],
            ['nova', 315, 230, ['Supernova', 'Supernova'], ['’n Reuse ontploffing wat swaar elemente die ruimte in sprei.', 'A giant explosion that scatters heavy elements into space.']],
            ['hole', 385, 230, ['Neutronster of swart gat', 'Neutron star or black hole'], ['Wat oorbly ná die ontploffing.', 'What is left after the explosion.']],
          ],
        ),
      },
    ),
    P(
      ['Swaar sterre sterf jonk', 'Heavy stars die young'],
      [
        'Die Son sal ongeveer 10 miljard jaar lank skyn. ’n Ster van 20 keer die Son se massa het meer brandstof, maar brand dit so vinnig op dat dit net omtrent 10 miljoen jaar leef. Klein rooi dwerge brand stadig en kan triljoene jare leef. Supernovas versprei elemente soos yster in die ruimte. Die yster in jou bloed is in sulke sterre gemaak.',
        'The Sun will shine for about 10 billion years. A star of 20 times the Sun’s mass has more fuel, but burns it so fast that it lives only about 10 million years. Small red dwarfs burn slowly and can live for trillions of years. Supernovas scatter elements such as iron into space. The iron in your blood was made in such stars.',
      ],
      { pic: 'sparkles', fun: ['Ons Son se sterre-grootouers het al ontplof voor die sonnestelsel gevorm het.', 'The Sun’s star ancestors had already exploded before the solar system formed.'] },
    ),
  ],
  asks: [
    A(1, ['Wat is ’n ster?', 'What is a star?'], ['’n Reuse bal warm gas wat self lig maak', 'A giant ball of hot gas that shines'], [['’n Klein, warm rots wat in die donker gloei', 'A small, hot rock that glows in the dark'], ['’n Planeet wat die Son se lig weerkaats', 'A planet that reflects the Sun’s light'], ['’n Klein gat in die naghemel waardeur lig skyn', 'A tiny hole in the dark sky showing light']], ['Sterre gebruik kernsametsmelting.', 'Stars use nuclear fusion.']),
    A(1, ['Watter kleur ster is die warmste?', 'Which colour star is the hottest?'], ['Blou', 'Blue'], [['Rooi', 'Red'], ['Geel', 'Yellow'], ['Oranje', 'Orange']], ['Blou sterre is meer as 30 000 °C.', 'Blue stars are over 30 000 °C.']),
    A(1, ['Waar word sterre gebore?', 'Where are stars born?'], ['In ’n newel (’n gas- en stofwolk)', 'In a nebula (a gas and dust cloud)'], [['Diep binne die hart van ’n swart gat', 'Deep inside the heart of a black hole'], ['In die stert van ’n langperiode-komeet', 'In the tail of a long-period comet'], ['In die middel van die asteroïdegordel', 'In the middle of the asteroid belt']], ['Swaartekrag pers die wolk saam.', 'Gravity squeezes the cloud together.']),
    A(1, ['Wat word ons Son aan die einde van sy lewe?', 'What will our Sun become at the end of its life?'], ['’n Wit dwerg', 'A white dwarf'], [['’n Swart gat', 'A black hole'], ['’n Supernova', 'A supernova'], ['’n Neutronster', 'A neutron star']], ['Die Son is nie swaar genoeg om te ontplof nie.', 'The Sun is not heavy enough to explode.']),
    A(2, ['Watter kleur ster is koeler as die Son?', 'Which colour star is cooler than the Sun?'], ['Rooi', 'Red'], [['Blou', 'Blue'], ['Wit', 'White'], ['Blouwit', 'Blue-white']], ['Rooi is die koelste kleur.', 'Red is the coolest colour.']),
    A(2, ['Hoe word ’n ster genoem wat stabiel waterstof saamsmelt?', 'What is a star called that steadily fuses hydrogen?'], ['’n Hoofreeksster', 'A main-sequence star'], [['’n Protoster wat nog vorm', 'A protostar still forming'], ['’n Wit dwerg wat afkoel', 'A white dwarf, now cooling'], ['’n Newel van gas en stof', 'A nebula of gas and dust']], ['Die Son is nou ’n hoofreeksster.', 'The Sun is a main-sequence star now.']),
    A(2, ['Wat is ’n rooi reus?', 'What is a red giant?'], ['’n Ou ster wat opgeswel het', 'An old star that has swollen up'], [['’n Pasgebore ster nog in sy wolk', 'A newborn star still in its cloud'], ['’n Planeet van gloeiende rooi gas', 'A planet made of glowing red gas'], ['’n Rooi maan wat om Mars wentel', 'A red moon that circles Mars']], ['Dit gebeur wanneer die waterstof in die kern opraak.', 'It happens when the hydrogen in the core runs low.']),
    A(2, ['Wat gebeur met ’n baie swaar ster aan die einde?', 'What happens to a very heavy star at the end?'], ['Dit ontplof as ’n supernova', 'It explodes as a supernova'], [['Dit word ’n planeet', 'It becomes a planet'], ['Dit vervaag stil uit die oog', 'It quietly fades out of sight'], ['Dit word ’n helder nuwe maan', 'It becomes a bright new Moon']], ['Dan bly ’n neutronster of swart gat oor.', 'A neutron star or black hole is left.']),
    A(2, ['Watter kleur is Betelgeuse?', 'What colour is Betelgeuse?'], ['Rooi', 'Red'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Wit', 'White']], ['Dit is ’n rooi superreus in Orion.', 'It is a red supergiant in Orion.']),
    A(2, ['Hoe groot is ’n wit dwerg ongeveer?', 'About how big is a white dwarf?'], ['So groot soos die Aarde', 'As big as the Earth'], [['So groot soos die Son', 'As big as the Sun'], ['So groot soos ’n sokkerbal', 'As big as a football'], ['So groot soos Jupiter se orbit', 'As big as Jupiter’s orbit']], ['Dit is klein maar baie dig.', 'It is small but very dense.']),
    A(3, ['Hoekom kan ’n baie helder ster dof lyk?', 'Why can a very bright star look faint?'], ['Dit is baie ver weg', 'It is very far away'], [['Dit is baie koud', 'It is very cold'], ['Dit is aan die slaap', 'It is asleep'], ['Dit is net ’n weerkaatsing', 'It is only a reflection']], ['Afstand maak lig dowwer.', 'Distance makes light fainter.']),
    A(3, ['Watter ster leef langer: ’n klein rooi dwerg of ’n baie swaar ster?', 'Which star lives longer: a small red dwarf or a very heavy star?'], ['Die rooi dwerg, want dit brand stadig', 'The red dwarf, because it burns slowly'], [['Die swaar ster, want dit het meer brandstof', 'The heavy star, because it has more fuel'], ['Hulle leef ewe lank, want sterre sterf nooit', 'They live equally long, because stars never die'], ['Nie een leef nie, want sterre het nie ’n leeftyd nie', 'Neither lives, since stars do not have a lifetime']], ['Swaar sterre gebruik hul brandstof vinnig op.', 'Heavy stars use up their fuel quickly.']),
    A(3, ['Die Son is geel en 5 500 °C. Wat sê dit van sy temperatuur?', 'The Sun is yellow and 5 500 °C. What does that say about its temperature?'], ['Middelmatig: warmer as rooi, koeler as blou', 'It is medium: hotter than red, cooler than blue'], [['Dit is die warmste soort ster, warmer as almal', 'It is the hottest kind of star, hotter than all'], ['Dit is die koelste soort ster, koeler as almal', 'It is the coolest kind of star, cooler than all'], ['Kleur vertel ons glad niks oor temperatuur nie', 'Colour tells us nothing about temperature at all']], ['Geel lê in die middel van die kleurreeks.', 'Yellow lies in the middle of the colour range.']),
    A(3, ['Wat maak ’n protoster warm?', 'What makes a protostar hot?'], ['Swaartekrag wat die wolk saampers', 'Gravity squeezing the cloud together'], [['Sonlig van nabygeleë sterre wat daarop val', 'Sunlight from nearby stars falling on it'], ['’n Ontploffing binne die wolk', 'An explosion inside the cloud'], ['Die trek van ’n nabygeleë maan op die wolk', 'The pull of a nearby Moon on the cloud']], ['Saampersing verhit gas.', 'Squeezing heats gas.']),
    A(3, ['Wat bly na ’n supernova van ’n baie swaar ster oor?', 'What is left after a supernova of a very heavy star?'], ['’n Neutronster of swart gat', 'A neutron star or a black hole'], [['’n Wit dwerg wat stadig afkoel', 'A white dwarf that slowly cools'], ['’n Newel wat weer ’n planeet word', 'A nebula that becomes a planet'], ['Absoluut niks bly daarna oor nie', 'Nothing at all is left behind']], ['Die kern word saamgepers.', 'The core is crushed together.']),
    A(3, ['Hoekom skyn ’n ster?', 'Why does a star shine?'], ['Kernsametsmelting in sy kern', 'Nuclear fusion in its core'], [['Dit weerkaats ander sterre', 'It reflects other stars'], ['Dit brand soos ’n vuur met suurstof', 'It burns like a fire with oxygen'], ['Dit is warm van die Aarde se lig', 'It is warmed by the Earth’s light']], ['Waterstof word helium en stel energie vry.', 'Hydrogen becomes helium and releases energy.']),
    A(4, ['Ster A is blou, ster B is rooi. Beide is ewe groot. Watter een is warmer?', 'Star A is blue, star B is red. Both are the same size. Which is hotter?'], ['A, die blou ster', 'A, the blue star'], [['B, die rooi ster', 'B, the red star'], ['Hulle is ewe warm', 'They are equally hot'], ['Dit kan nie gesê word nie', 'It cannot be said']], ['Blou is warmer as rooi.', 'Blue is hotter than red.']),
    A(4, ['Die Son leef 10 miljard jaar; ’n ster van 20 Son-massas 10 miljoen jaar. Hoeveel keer korter leef die swaar ster?', 'The Sun lives 10 billion years; a star of 20 Sun masses 10 million years. How many times shorter does the heavy star live?'], ['1 000 keer', '1 000 times'], [['2 keer', '2 times'], ['20 keer', '20 times'], ['1 miljoen keer', '1 million times']], ['10 000 miljoen ÷ 10 miljoen = 1 000.', '10 000 million ÷ 10 million = 1 000.']),
    A(4, ['Watter volgorde is korrek vir ’n ster soos die Son?', 'Which order is correct for a star like the Sun?'], ['Newel, protoster, hoofreeksster, rooi reus, wit dwerg', 'Nebula, protostar, main-sequence star, red giant, white dwarf'], [['Protoster, newel, rooi reus, hoofreeksster, wit dwerg', 'Protostar, nebula, red giant, main-sequence star, white dwarf'], ['Wit dwerg, rooi reus, hoofreeksster, protoster, newel', 'White dwarf, red giant, main-sequence star, protostar, nebula'], ['Newel, hoofreeksster, protoster, wit dwerg, rooi reus', 'Nebula, main-sequence star, protostar, white dwarf, red giant']], ['Die ster word gebore, leef lank en sterf dan.', 'The star is born, lives long and then dies.']),
    A(4, ['’n Ster lyk dof, maar ’n sterrekundige sê dit is baie helder. Wat is die beste verklaring?', 'A star looks faint, but an astronomer says it is very bright. What is the best explanation?'], ['Dit is baie ver weg', 'It is very far away'], [['Dit is baie naby', 'It is very close'], ['Die sterrekundige is verkeerd', 'The astronomer is wrong'], ['Dit is ’n planeet', 'It is a planet']], ['Werklike helderheid en lyk-helderheid is nie dieselfde nie.', 'Real brightness and apparent brightness are not the same.']),
    A(4, ['Waar is die yster in jou bloed gemaak?', 'Where was the iron in your blood made?'], ['In sterre wat lank gelede ontplof het', 'In stars that exploded long ago'], [['In die Aarde se kern deur vulkane gemaak', 'In the Earth’s core by volcanoes'], ['In die Maan se stowwerige krater', 'In the Moon’s dusty craters'], ['In jou liggaam wanneer jy kos eet', 'In your body when you eat food']], ['Swaar elemente word in sterre en supernovas gemaak.', 'Heavy elements are made in stars and supernovas.']),
    A(5, ['Hoekom sterf ’n swaarder ster vroeër al het dit meer brandstof?', 'Why does a heavier star die sooner although it has more fuel?'], ['Dit brand sy brandstof veel vinniger op', 'It burns up its fuel much faster'], [['Dit het minder brandstof om te brand', 'It has less fuel to burn'], ['Dit word deur die naaste ster uitgedoof', 'It is put out by the nearest star'], ['Dit is so koud dat sy brandstof vries', 'It is so cold that its fuel freezes']], ['Groter druk en hitte beteken vinniger sametsmelting.', 'Greater pressure and heat mean faster fusion.']),
    A(5, ['Betelgeuse is koeler as die Son, maar baie helderder. Hoe kan dit?', 'Betelgeuse is cooler than the Sun, yet far brighter. How can this be?', ], ['Hy is baie groter, so hy gee veel meer lig', 'It is far bigger, so it gives out much more light'], [['Rooi sterre is altyd helderder as geel sterre', 'Red stars are always brighter than yellow ones'], ['Hy is baie nader aan die Aarde as die Son', 'It is much nearer to the Earth than the Sun is'], ['Koeler sterre maak altyd meer lig as warm sterre', 'Cooler stars always make more light than hot ones']], ['’n Groot oppervlak straal baie lig uit, al is dit koeler.', 'A large surface gives out a lot of light, even if it is cooler.']),
    A(5, ['’n Wit dwerg het geen sametsmelting nie. Wat gebeur oor miljarde jare met sy gloed?', 'A white dwarf has no fusion. What happens to its glow over billions of years?', ], ['Dit koel stadig af en vervaag', 'It slowly cools and fades'], [['Dit word al helderder en helderder', 'It gets brighter and brighter'], ['Dit bly altyd presies dieselfde', 'It always stays exactly the same'], ['Dit swel weer op tot ’n newel', 'It swells up into a nebula again']], ['Sonder nuwe energie verloor dit net hitte.', 'Without new energy it only loses heat.']),
  ],
};

const U11: Unit = {
  id: 'space-southern-sky',
  title: B('Sterrebeelde en die suidelike naghemel', 'Constellations and the southern sky'),
  blurb: B('Vind die Suiderkruis, Orion en die sterrekykers van die Karoo.', 'Find the Southern Cross, Orion and the star watchers of the Karoo.'),
  pic: 'night-with-stars',
  ages: ['6-8', '9-11'],
  pages: [
    P(
      ['Prente in die sterre', 'Pictures in the stars'],
      [
        'Mense het lank gelede patrone in die sterre gesien en hulle name gegee. So ’n patroon heet ’n sterrebeeld. Daar is 88 amptelike sterrebeelde. Die sterre in ’n patroon is nie naby mekaar nie; hulle lyk net so van die Aarde af. Die Xhosa-mense noem die Sewe Sustertjies Isilimela, die ploegster: wanneer dit in Junie opkom, is dit tyd om te ploeg.',
        'Long ago people saw patterns in the stars and gave them names. Such a pattern is called a constellation. There are 88 official constellations. The stars in a pattern are not close to each other; they only look that way from Earth. The Xhosa people call the Pleiades Isilimela, the ploughing star: when it rises in June, it is time to plough.',
      ],
      { pic: 'night-with-stars' },
    ),
    P(
      ['Die Suiderkruis en hoe om suid te vind', 'The Southern Cross and how to find south'],
      [
        'Die Suiderkruis is die kleinste sterrebeeld, met vier helder sterre in ’n kruis. Die twee Wysers, Alfa en Beta Centauri, wys na die Kruis. Om suid te vind: verleng die lang arm van die Kruis 4½ keer, en kyk reguit af na die grond: dit is suid. Die suidelike hemelpool is dié punt. Daar is geen helder “Suidster” soos die Noordster nie.',
        'The Southern Cross is the smallest constellation, with four bright stars in a cross. The two Pointers, Alpha and Beta Centauri, point towards the Cross. To find south: extend the long arm of the Cross 4½ times, then look straight down to the ground: that is south. This point is the south celestial pole. There is no bright “South Star” like the North Star.',
      ],
      {
        diagram: D(
          `<rect x="0" y="0" width="400" height="300" fill="#1f2a4d"/>
<g stroke="#9fb0e0" stroke-width="1.5" fill="none"><line x1="270" y1="40" x2="270" y2="72"/><line x1="258" y1="52" x2="282" y2="48"/><line x1="194" y1="64" x2="216" y2="56" stroke-dasharray="3 3"/></g>
<g stroke="#f2b134" stroke-width="2" stroke-dasharray="6 4" fill="none"><line x1="270" y1="72" x2="270" y2="216"/><line x1="205" y1="60" x2="270" y2="216"/></g>
<circle cx="270" cy="216" r="9" fill="none" stroke="#ff6b6b" stroke-width="2"/>
<g><circle cx="270" cy="40" r="4" fill="#fff"/><circle cx="270" cy="72" r="5" fill="#fff"/><circle cx="258" cy="52" r="4.5" fill="#fff"/><circle cx="282" cy="48" r="3.5" fill="#fff"/><circle cx="274" cy="60" r="2" fill="#fff"/><circle cx="216" cy="56" r="5.5" fill="#fff"/><circle cx="194" cy="64" r="6" fill="#fff"/></g>
<g fill="#cfd8ff"><circle cx="60" cy="40" r="1.5"/><circle cx="90" cy="110" r="1.5"/><circle cx="350" cy="120" r="1.5"/><circle cx="330" cy="30" r="1.5"/><circle cx="120" cy="180" r="1.5"/><circle cx="350" cy="190" r="1.5"/><circle cx="40" cy="160" r="1.5"/><circle cx="160" cy="25" r="1.5"/><circle cx="310" cy="250" r="1.5"/><circle cx="90" cy="230" r="1.5"/></g>
<path d="M0 285 Q60 262 120 280 T250 275 T400 282 L400 300 L0 300z" fill="#2c3a2a" stroke="#333" stroke-width="2"/>`,
          [
            ['gacrux', 270, 40, ['Gacrux', 'Gacrux'], ['Die boonste ster van die Kruis, rooi van kleur.', 'The top star of the Cross, red in colour.']],
            ['acrux', 270, 72, ['Acrux', 'Acrux'], ['Die onderste, helderste ster van die Kruis. Meet van hier af.', 'The bottom, brightest star of the Cross. Measure from here.']],
            ['hadar', 216, 56, ['Hadar (Beta Centauri)', 'Hadar (Beta Centauri)'], ['Die Wyser naaste aan die Kruis.', 'The pointer closest to the Cross.']],
            ['alpha', 194, 64, ['Alfa Centauri', 'Alpha Centauri'], ['Die ander Wyser en die naaste ster-stelsel aan ons Son.', 'The other pointer and the closest star system to our Sun.']],
            ['axis', 270, 144, ['Lang arm verleng', 'Long arm extended'], ['Gaan 4½ keer die lengte van die lang arm af.', 'Go 4½ times the length of the long arm down.']],
            ['bisector', 238, 138, ['Middellyn van die Wysers', 'Pointers’ bisector'], ['’n Lyn reghoekig deur die middel tussen die Wysers kruis die ander lyn by die pool.', 'A line at right angles through the middle between the Pointers meets the other line at the pole.']],
            ['scp', 270, 216, ['Suidelike hemelpool', 'South celestial pole'], ['Reg onder hierdie punt is suid.', 'Straight below this point is south.']],
          ],
        ),
      },
    ),
    P(
      ['Orion, die jagter', 'Orion, the hunter'],
      [
        'Orion is maklik om te herken: drie sterre in ’n ry vorm sy gordel, die Drie Konings. Betelgeuse is ’n rooi ster en Rigel ’n blouwit ster. In Suid-Afrika sien ons Orion “onderstebo” vergeleke met Europa. Onder die gordel hang sy swaard, met die Orion-newel, ’n wolk waar nuwe sterre gebore word. Orion is in Desember snags sigbaar, in ons somer.',
        'Orion is easy to recognise: three stars in a row form his belt, the Three Kings. Betelgeuse is a red star and Rigel a blue-white star. In South Africa we see Orion “upside down” compared with Europe. Below the belt hangs his sword, with the Orion Nebula, a cloud where new stars are born. Orion is visible at night in December, in our summer.',
      ],
      { pic: 'star', fun: ['Die lyn deur Orion se gordel wys na Sirius, die helderste ster in die naghemel.', 'The line through Orion’s belt points to Sirius, the brightest star in the night sky.'] },
    ),
    P(
      ['Die Magellaanse Wolke', 'The Magellanic Clouds'],
      [
        'In ’n donker hemel in die suide sien jy twee waasagtige kolle, soos stukkies van die Melkweg wat losgebreek het. Dit is die Groot en Klein Magellaanse Wolk: klein sterrestelsels wat om ons Melkweg wentel. Hulle is ongeveer 160 000 en 200 000 ligjare ver. ’n Ligjaar is die afstand wat lig in ’n jaar aflê; meer daaroor in eenheid 13.',
        'In a dark sky in the south you see two hazy patches, like pieces of the Milky Way that broke off. They are the Large and Small Magellanic Clouds: small galaxies that orbit our Milky Way. They are about 160 000 and 200 000 light-years away. A light-year is the distance light travels in a year; more about that in unit 13.',
      ],
      { pic: 'milky-way' },
    ),
    P(
      ['Sterrekykers van die Karoo', 'Star watchers of the Karoo'],
      [
        'By Sutherland in die Noord-Kaap is SALT, die Suider-Afrikaanse Groot Teleskoop. Sy spieël van 91 seshoeke is 11 m wyd: die grootste in die suidelike halfrond. Naby Carnarvon staan MeerKAT, ’n radioteleskoop met 64 skottels. Dit word deel van die SKA, die grootste radioteleskoop ter wêreld. Die Karoo is donker, droog en baie stil vir radiogolwe, en word beskerm.',
        'At Sutherland in the Northern Cape is SALT, the Southern African Large Telescope. Its mirror of 91 hexagons is 11 m wide: the largest in the southern hemisphere. Near Carnarvon stands MeerKAT, a radio telescope with 64 dishes. It becomes part of the SKA, the biggest radio telescope in the world. The Karoo is dark, dry and very quiet for radio waves, and it is protected.',
      ],
      { pic: 'telescope', fun: ['Radioteleskope vang radiogolwe uit die ruimte. Dit gaan deur wolke en dagbreek, so MeerKAT kan ook bedags werk.', 'Radio telescopes collect radio waves from space. These pass through clouds and daylight, so MeerKAT can work by day too.'] },
    ),
  ],
  asks: [
    A(1, ['Wat is ’n sterrebeeld?', 'What is a constellation?'], ['’n Patroon van sterre met ’n naam', 'A pattern of stars with a name'], [['’n Groep planete in ’n lyn', 'A group of planets in a line'], ['’n Soort teleskoop vir die sterre', 'A kind of telescope for the stars'], ['’n Helder ster wat oor die hemel beweeg', 'A bright star that moves across the sky']], ['Mense het patrone in die sterre benoem.', 'People named patterns in the stars.']),
    A(1, ['Watter vorm maak die Suiderkruis?', 'What shape does the Southern Cross make?'], ['’n Kruis', 'A cross'], [['’n Sirkel', 'A circle'], ['’n Driehoek', 'A triangle'], ['’n Reguit lyn', 'A straight line']], ['Vier helder sterre vorm ’n kruis.', 'Four bright stars form a cross.']),
    A(1, ['Waar staan SALT?', 'Where does SALT stand?'], ['By Sutherland in die Karoo', 'At Sutherland in the Karoo'], [['Op Tafelberg in Kaapstad', 'On Table Mountain in Cape Town'], ['In die Kruger Nasionale Park', 'At the Kruger National Park'], ['Aan die kus naby Durban', 'On the coast near Durban']], ['Die Karoo het donker, helder lug.', 'The Karoo has dark, clear skies.']),
    A(1, ['Watter rigting vind jy met die Suiderkruis?', 'Which direction do you find with the Southern Cross?'], ['Suid', 'South'], [['Noord', 'North'], ['Oos', 'East'], ['Wes', 'West']], ['Die lang arm wys na die suidelike hemelpool.', 'The long arm points to the south celestial pole.']),
    A(2, ['Hoeveel sterre vorm Orion se gordel?', 'How many stars form Orion’s belt?'], ['Drie', 'Three'], [['Twee', 'Two'], ['Vier', 'Four'], ['Sewe', 'Seven']], ['Dit word die Drie Konings genoem.', 'It is called the Three Kings.']),
    A(2, ['Watter kleur is Betelgeuse?', 'What colour is Betelgeuse?'], ['Rooi', 'Red'], [['Blou', 'Blue'], ['Groen', 'Green'], ['Pers', 'Purple']], ['Dit is ’n koel, rooi superreus.', 'It is a cool, red supergiant.']),
    A(2, ['Wat is MeerKAT?', 'What is MeerKAT?'], ['’n Radioteleskoop met 64 skottels', 'A radio telescope with 64 dishes'], [['’n Teleskoop met een glasspieël', 'A telescope with one glass mirror'], ['’n Ruimtetuig wat om Mars wentel', 'A spacecraft that orbits Mars'], ['’n Sterrebeeld naby die Suiderkruis', 'A constellation near the Southern Cross']], ['Dit is naby Carnarvon in die Karoo.', 'It is near Carnarvon in the Karoo.']),
    A(2, ['Wat is die Magellaanse Wolke?', 'What are the Magellanic Clouds?'], ['Klein sterrestelsels langs ons eie', 'Small galaxies beside our own'], [['Wolke in die Aarde se boonste lug', 'Clouds in the Earth’s upper air'], ['Twee groot sterre baie naby ons', 'Two big stars very close to us'], ['Die stert van ’n baie helder komeet', 'The tail of a very bright comet']], ['Hulle wentel om die Melkweg.', 'They orbit the Milky Way.']),
    A(2, ['Wat doen die twee Wysers?', 'What do the two Pointers do?'], ['Hulle wys na die Suiderkruis', 'They point to the Southern Cross'], [['Hulle wys na die opkomende Son', 'They point towards the rising Sun'], ['Hulle wys na Orion se gordel', 'They point towards Orion’s belt'], ['Hulle wys na die planeet Mars', 'They point towards the planet Mars']], ['Alfa en Beta Centauri is die Wysers.', 'Alpha and Beta Centauri are the Pointers.']),
    A(2, ['Hoekom is die Karoo goed vir teleskope?', 'Why is the Karoo good for telescopes?'], ['Dit is donker, droog en ver van stede', 'It is dark, dry and far from big cities'], [['Dit is naby die see met mistige lug', 'It is close to the sea with misty air'], ['Dit het swaar reën deur die hele jaar', 'It has heavy rain through the whole year'], ['Dit het oral helder straatligte en gloed', 'It has bright street lighting everywhere']], ['Min lig en wolke beteken ’n helder uitsig.', 'Little light and few clouds mean a clear view.']),
    A(3, ['Hoe vind jy suid met die Suiderkruis?', 'How do you find south with the Southern Cross?'], ['Verleng die lang arm 4½ keer en kyk af', 'Extend the long arm 4½ times and look down'], [['Volg die kort arm opwaarts na die horison', 'Follow the short arm upwards to the horizon'], ['Soek die helderste ster en stap daarheen', 'Find the brightest star and walk towards it'], ['Wag totdat die Son links van jou opkom', 'Wait for the Sun to rise on the left']], ['Die punt is die suidelike hemelpool.', 'The point is the south celestial pole.']),
    A(3, ['Hoekom is die sterre in ’n sterrebeeld nie noodwendig naby mekaar nie?', 'Why are the stars of a constellation not necessarily close to each other?'], ['Hulle lyk naby, maar is eintlik ver uitmekaar', 'They look close but are really far apart'], [['Hulle word deur gasstringe aan mekaar vas gehou', 'They are joined to each other by gas strings'], ['Hulle is almal dieselfde ster wat baie keer gesien word', 'They are all the same star seen many times'], ['Hulle is planete wat om mekaar wentel', 'They are planets that circle each other']], ['Ons sien net ’n plat patroon.', 'We only see a flat pattern.']),
    A(3, ['Wat is die Orion-newel?', 'What is the Orion Nebula?'], ['’n Wolk waar nuwe sterre ontstaan', 'A cloud where new stars are born'], [['’n Sterrestelsel van miljarde sterre', 'A galaxy of many billion stars'], ['’n Rooi ster naby die Suiderkruis', 'A red star near the Southern Cross'], ['’n Komeet wat elke jaar terugkeer', 'A comet that returns every year']], ['Dit is ’n kraamkamer vir sterre.', 'It is a nursery for stars.']),
    A(3, ['Hoekom is daar nie ’n helder “Suidster” soos die Noordster nie?', 'Why is there no bright “South Star” like the North Star?'], ['Geen helder ster is naby die suidpool nie', 'No bright star sits near the south pole'], [['Daar is glad geen pool in die suidelike hemel nie', 'There is no pole in the southern sky at all'], ['Die Suiderkruis is self die Suidster', 'The Southern Cross is itself the South Star'], ['Die Son se skerp lig versteek dit in die suide', 'The Sun’s glare hides it from the south']], ['Daarom gebruik ons die Suiderkruis en die Wysers.', 'That is why we use the Southern Cross and the Pointers.']),
    A(3, ['Wat is die SKA?', 'What is the SKA?'], ['’n Reuse radioteleskoop-reeks in die Karoo', 'A giant radio telescope array in the Karoo'], [['’n Ruimtestasie wat hoog bo die Aarde wentel', 'A space station that orbits above the Earth'], ['’n Maan van Saturnus met waterys-geisers', 'A moon of Saturn with water-ice geysers'], ['’n Helder blou ster in Orion se gordel', 'A bright blue star in the belt of Orion']], ['MeerKAT word deel daarvan.', 'MeerKAT becomes part of it.']),
    A(3, ['Wat het Isilimela vir die Xhosa-mense aangedui?', 'What did Isilimela tell the Xhosa people?'], ['Dit is byna tyd om te ploeg', 'It is almost time to plough'], [['Dit is tyd om te jag', 'It is time to hunt'], ['Dit is tyd vir die see', 'It is time for the sea'], ['Dit is die einde van die winter', 'It is the end of the winter']], ['Die ster se opkoms in Junie was ’n kalender.', 'The star’s rising in June was a calendar.']),
    A(4, ['Die lang arm van die Kruis is 6° lank. Hoe ver is die pool van die onderste ster (4½ keer)?', 'The long arm of the Cross is 6° long. How far is the pole from the bottom star (4½ times)?'], ['27°', '27°'], [['6°', '6°'], ['10°', '10°'], ['45°', '45°']], ['4,5 × 6 = 27.', '4.5 × 6 = 27.']),
    A(4, ['Rigel is blouwit en Betelgeuse is rooi. Watter een is warmer?', 'Rigel is blue-white and Betelgeuse is red. Which is hotter?'], ['Rigel', 'Rigel'], [['Betelgeuse', 'Betelgeuse'], ['Hulle is ewe warm', 'They are equally hot'], ['Dit kan nie bepaal word nie', 'It cannot be determined']], ['Blou sterre is warmer as rooi.', 'Blue stars are hotter than red.']),
    A(4, ['Die SKA sal 197 skottels hê, waarvan 64 MeerKAT s’n is. Hoeveel is nuut?', 'The SKA will have 197 dishes, of which 64 are MeerKAT’s. How many are new?'], ['133', '133'], [['64', '64'], ['261', '261'], ['197', '197']], ['197 − 64 = 133.', '197 − 64 = 133.']),
    A(4, ['Orion is in Desember snags hoog sigbaar, maar nie in Junie snags nie. Wat verduidelik dit?', 'Orion is high in the sky at night in December, but not at night in June. What explains this?'], ['Die Aarde wentel om die Son, so ons sien snags ander sterre', 'The Earth orbits the Sun, so we see other stars at night'], [['Orion self reis in Junie na ’n ander deel van die sterrestelsel', 'Orion itself travels to another part of the galaxy in June'], ['Die Maan beweeg die hele Junie voor Orion verby', 'The Moon moves in front of Orion for the whole of June'], ['Orion is ’n somerster wat net bestaan wanneer dit warm is', 'Orion is a summer star that only exists when it is warm']], ['In Junie is Orion aan die Son se kant, in die dagtyd-hemel.', 'In June Orion is on the Sun’s side, in the daytime sky.']),
    A(4, ['Jy sien die Suiderkruis regop met sy lang arm onderentoe. Waar is suid?', 'You see the Southern Cross upright with its long arm pointing down. Where is south?', ], ['Op die horison onder die Kruis', 'On the horizon below the Cross'], [['Reg bo die kop van die Kruis', 'Straight above the top of the Cross'], ['Links van die Kruis, laag af', 'To the left of the Cross, low down'], ['Presies in die middel van die Kruis', 'Right in the middle of the Cross']], ['Die pool lê onder die Kruis en suid is op die horison daaronder.', 'The pole lies below the Cross and south is on the horizon beneath it.']),
    A(5, ['’n Foto met ’n baie lang beligting van die suidelike hemel wys sirkels van sterre. Wat is die middelpunt?', 'A very long exposure of the southern sky shows circles of stars. What is the centre?'], ['Die suidelike hemelpool', 'The south celestial pole'], [['Die Son, middelpunt van alles', 'The Sun, centre of everything'], ['Die Maan, helderste in die nag', 'The Moon, brightest at night'], ['Die middel van die Suiderkruis', 'The middle of the Southern Cross']], ['Die Aarde draai om die as wat na die pool wys.', 'The Earth spins about the axis pointing to the pole.']),
    A(5, ['Hoekom kan MeerKAT bedags en deur wolke werk, maar SALT nie?', 'Why can MeerKAT work by day and through clouds, but SALT cannot?'], ['Radiogolwe gaan deur wolke en daglig', 'Radio waves pass through clouds and daylight'], [['MeerKAT is groter en ignoreer dus die Son', 'MeerKAT is larger and so it ignores the Sun'], ['SALT het bedags geen elektriese krag nie', 'SALT has no electric power during the day'], ['MeerKAT werk op sonlig, so dit het die Son nodig', 'MeerKAT works on sunlight, so it needs the Sun']], ['Hulle vang verskillende soorte lig op.', 'They collect different kinds of light.']),
    A(5, ['Hoekom word die Karoo “radiostil” gehou (min selfoonmaste)?', 'Why is the Karoo kept “radio quiet” (few cell phone masts)?'], ['Selfoonseine oordonder swak ruimte-radiogolwe', 'Phone signals drown out faint space radio waves'], [['Selfone laat die sterre baie dowwer lyk', 'Cell phones make the stars look much dimmer'], ['Die masts kan skape en ander plaasdiere beseer', 'The masts could hurt the sheep and farm animals'], ['Radiogolwe is skadelik vir mense in die omtrek', 'Radio waves are harmful to people nearby']], ['Dit is soos om langs ’n skreeuer na ’n fluistering te luister.', 'It is like trying to hear a whisper next to someone shouting.']),
  ],
};

const U12: Unit = {
  id: 'space-galaxies',
  title: B('Sterrestelsels en die Melkweg', 'Galaxies and the Milky Way'),
  blurb: B('Ons Son is een van honderde miljarde sterre in ons tuisstelsel.', 'Our Sun is one of hundreds of billions of stars in our home galaxy.'),
  pic: 'milky-way',
  ages: ['9-11'],
  pages: [
    P(
      ['Eilande van sterre', 'Islands of stars'],
      [
        '’n Sterrestelsel is ’n reuse versameling sterre, gas en stof wat deur swaartekrag saamgehou word. Ons Son is een van honderde miljarde sterre in ons sterrestelsel, die Melkweg. Daar is honderde miljarde sterrestelsels in die heelal. Byna elke groot sterrestelsel het ’n reuse swart gat in sy middel.',
        'A galaxy is a giant collection of stars, gas and dust held together by gravity. Our Sun is one of hundreds of billions of stars in our galaxy, the Milky Way. There are hundreds of billions of galaxies in the universe. Almost every large galaxy has a giant black hole at its centre.',
      ],
      { pic: 'milky-way' },
    ),
    P(
      ['Drie soorte sterrestelsels', 'Three kinds of galaxies'],
      [
        'Spiraalstelsels het ’n middelste verdikking en kronkelende arms waar nuwe sterre gebore word. Ons Melkweg is een. Elliptiese stelsels is gladde, ovaal bolle met meestal ou sterre en min gas, dus word daar min nuwe sterre gebore. Onreëlmatige stelsels het geen vaste vorm nie; die Magellaanse Wolke is voorbeelde.',
        'Spiral galaxies have a central bulge and winding arms where new stars are born. Our Milky Way is one. Elliptical galaxies are smooth, oval balls with mostly old stars and little gas, so few new stars are born. Irregular galaxies have no fixed shape; the Magellanic Clouds are examples.',
      ],
      { pic: 'sparkles' },
    ),
    P(
      ['Ons tuisstelsel', 'Our home galaxy'],
      [
        'Die Melkweg is ’n spiraalstelsel van omtrent 100 000 ligjaar wyd, maar net ongeveer 1 000 ligjaar dik: soos ’n plat skyf. Die Son lê in een van die arms, ongeveer 26 000 ligjaar van die middel, en wentel in omtrent 230 miljoen jaar een keer om die middel. Stofwolke versteek die middel vir sigbare lig, maar radiogolwe kom deur.',
        'The Milky Way is a spiral galaxy about 100 000 light-years wide, but only about 1 000 light-years thick: like a flat disc. The Sun lies in one of the arms, about 26 000 light-years from the centre, and goes around the centre once in about 230 million years. Dust clouds hide the centre from visible light, but radio waves get through.',
      ],
      {
        diagram: D(
          `<rect x="0" y="0" width="400" height="300" fill="#1b2347"/>
<path d="M216 150 L217 153 L217 157 L216 161 L215 165 L212 169 L209 173 L205 176 L199 178 L193 180 L186 180 L179 179 L172 176 L165 171 L159 165 L153 157 L149 147 L147 136 L148 124 L150 112 L156 99 L164 87 L176 76 L191 67 L208 60 L227 57 L249 58 L271 64 L293 74 L314 90" fill="none" stroke="#b9c8ff" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
<path d="M216 150 L217 153 L217 157 L216 161 L215 165 L212 169 L209 173 L205 176 L199 178 L193 180 L186 180 L179 179 L172 176 L165 171 L159 165 L153 157 L149 147 L147 136 L148 124 L150 112 L156 99 L164 87 L176 76 L191 67 L208 60 L227 57 L249 58 L271 64 L293 74 L314 90" fill="none" stroke="#e8eeff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
<path d="M200 166 L197 167 L193 167 L189 166 L185 165 L181 162 L177 159 L174 155 L172 149 L170 143 L170 136 L171 129 L174 122 L179 115 L185 109 L193 103 L203 99 L214 97 L226 98 L238 100 L251 106 L263 114 L274 126 L283 141 L290 158 L293 177 L292 199 L286 221 L276 243 L260 264" fill="none" stroke="#b9c8ff" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
<path d="M200 166 L197 167 L193 167 L189 166 L185 165 L181 162 L177 159 L174 155 L172 149 L170 143 L170 136 L171 129 L174 122 L179 115 L185 109 L193 103 L203 99 L214 97 L226 98 L238 100 L251 106 L263 114 L274 126 L283 141 L290 158 L293 177 L292 199 L286 221 L276 243 L260 264" fill="none" stroke="#e8eeff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
<path d="M184 150 L183 147 L183 143 L184 139 L185 135 L188 131 L191 127 L195 124 L201 122 L207 120 L214 120 L221 121 L228 124 L235 129 L241 135 L247 143 L251 153 L253 164 L252 176 L250 188 L244 201 L236 213 L224 224 L209 233 L192 240 L173 243 L151 242 L129 236 L107 226 L86 210" fill="none" stroke="#b9c8ff" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
<path d="M184 150 L183 147 L183 143 L184 139 L185 135 L188 131 L191 127 L195 124 L201 122 L207 120 L214 120 L221 121 L228 124 L235 129 L241 135 L247 143 L251 153 L253 164 L252 176 L250 188 L244 201 L236 213 L224 224 L209 233 L192 240 L173 243 L151 242 L129 236 L107 226 L86 210" fill="none" stroke="#e8eeff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
<path d="M200 134 L203 133 L207 133 L211 134 L215 135 L219 138 L223 141 L226 145 L228 151 L230 157 L230 164 L229 171 L226 178 L221 185 L215 191 L207 197 L197 201 L186 203 L174 202 L162 200 L149 194 L137 186 L126 174 L117 159 L110 142 L107 123 L108 101 L114 79 L124 57 L140 36" fill="none" stroke="#b9c8ff" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
<path d="M200 134 L203 133 L207 133 L211 134 L215 135 L219 138 L223 141 L226 145 L228 151 L230 157 L230 164 L229 171 L226 178 L221 185 L215 191 L207 197 L197 201 L186 203 L174 202 L162 200 L149 194 L137 186 L126 174 L117 159 L110 142 L107 123 L108 101 L114 79 L124 57 L140 36" fill="none" stroke="#e8eeff" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="200" cy="150" rx="30" ry="22" fill="#ffe08a" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="6" fill="#222"/>
<circle cx="160" cy="93" r="5" fill="#ffd54a" stroke="#fff" stroke-width="1.5"/>`,
          [
            ['centre', 190, 150, ['Middel met swart gat', 'Centre with black hole'], ['Hier is ’n reuse swart gat, miljoene keer swaarder as die Son.', 'Here is a giant black hole, millions of times heavier than the Sun.']],
            ['bulge', 226, 150, ['Middelste verdikking', 'Central bulge'], ['’n Ronde, dik kol van baie ou sterre.', 'A round, thick patch of many old stars.']],
            ['arm', 209, 233, ['Spiraalarm', 'Spiral arm'], ['Arms bevat gas en jong, helder sterre.', 'Arms contain gas and young, bright stars.']],
            ['sun', 160, 93, ['Ons Son', 'Our Sun'], ['Ongeveer halfpad uit, in ’n klein arm.', 'About halfway out, in a small arm.']],
          ],
        ),
      },
    ),
    P(
      ['Die Melkweg in die naghemel', 'The Milky Way in the night sky'],
      [
        'In ’n donker Karoo-nag sien jy ’n wasige band oor die lug: ons Melkweg. Ons is binne-in die plat skyf, so ons kyk langs die skyf en sien miljoene sterre as ’n band. In die rigting van die sterrebeeld Boogskutter (Sagittarius) is die band die dikste en helderste, want daar lê die middel. Dit is die beste in ons winter-aande te sien.',
        'On a dark Karoo night you see a hazy band across the sky: our Milky Way. We are inside the flat disc, so we look along the disc and see millions of stars as a band. In the direction of the constellation Sagittarius the band is thickest and brightest, because the centre lies there. It is best seen on our winter evenings.',
      ],
      { pic: 'night-with-stars', fun: ['MeerKAT het in 2022 ’n radiobeeld van die Melkweg se middel gemaak wat honderde vreemde draadjies wys.', 'In 2022 MeerKAT made a radio image of the centre of the Milky Way that shows hundreds of strange filaments.'] },
    ),
    P(
      ['Buurstelsels', 'Neighbouring galaxies'],
      [
        'Die naaste groot spiraalstelsel is Andromeda, ongeveer 2,5 miljoen ligjaar ver: omtrent 25 keer die Melkweg se wydte. In die 1920’s het Edwin Hubble getoon dat dit ’n eie sterrestelsel is, ver buite ons s’n. Die Magellaanse Wolke is nader. Andromeda en die Melkweg beweeg na mekaar toe en sal oor miljarde jare waarskynlik saamsmelt.',
        'The nearest large spiral galaxy is Andromeda, about 2.5 million light-years away: about 25 times the width of the Milky Way. In the 1920s Edwin Hubble showed that it is a galaxy of its own, far outside ours. The Magellanic Clouds are nearer. Andromeda and the Milky Way are moving towards each other and will probably merge in billions of years.',
      ],
      { pic: 'ringed-planet' },
    ),
  ],
  asks: [
    A(1, ['Wat is ’n sterrestelsel?', 'What is a galaxy?'], ['’n Reuse versameling sterre, gas en stof', 'A giant collection of stars, gas and dust'], [['’n Groot wolk waterdruppels hoog in die lug', 'A huge cloud of water drops high in the air'], ['’n Groep planete wat om een enkele ster wentel', 'A group of planets circling one single star'], ['’n Soort teleskoop om verre sterre te sien', 'A kind of telescope for seeing far-off stars']], ['’n Sterrestelsel kan honderde miljarde sterre hê.', 'A galaxy can have hundreds of billions of stars.']),
    A(1, ['Wat is die naam van ons sterrestelsel?', 'What is the name of our galaxy?'], ['Die Melkweg', 'The Milky Way'], [['Andromeda', 'Andromeda'], ['Orion', 'Orion'], ['Die Magellaanse Wolk', 'The Magellanic Cloud']], ['Die Son is een van sy sterre.', 'The Sun is one of its stars.']),
    A(1, ['Watter vorm het die Melkweg?', 'What shape does the Milky Way have?'], ['’n Spiraal', 'A spiral'], [['’n Ovaal sonder arms', 'An oval without arms'], ['’n Kubus', 'A cube'], ['Geen vaste vorm nie', 'No fixed shape']], ['Dit het ’n middel en kronkelende arms.', 'It has a centre and winding arms.']),
    A(1, ['Wat is in die middel van baie sterrestelsels?', 'What is at the centre of many galaxies?'], ['’n Reuse swart gat', 'A giant black hole'], [['’n Groot planeet met ringe', 'A huge ringed planet'], ['Een enkele rooi dwergster', 'One single red dwarf star'], ['Niks behalwe leë ruimte', 'Nothing but empty space']], ['Die Melkweg s’n is miljoene kere swaarder as die Son.', 'The Milky Way’s is millions of times heavier than the Sun.']),
    A(2, ['Ongeveer hoeveel sterre het die Melkweg?', 'About how many stars does the Milky Way have?'], ['Honderde miljarde', 'Hundreds of billions'], [['Omtrent duisend sterre', 'About a thousand stars'], ['’n Paar miljoen sterre', 'A few million stars'], ['Omtrent 100 000 sterre', 'About 100 000 stars']], ['Ons kan net ’n paar duisend sonder teleskoop sien.', 'We can see only a few thousand without a telescope.']),
    A(2, ['Wat kenmerk ’n spiraalstelsel?', 'What marks a spiral galaxy?'], ['Kronkelende arms met jong sterre', 'Winding arms with young stars'], [['Net ou rooi sterre sonder enige gas', 'Only old red stars with no gas at all'], ['Geen sterre nie, net donker leë wolke', 'No stars, only dark empty clouds'], ['Net een reuse-ster in die middel', 'Just one huge star at the centre']], ['In die arms word nuwe sterre gebore.', 'New stars are born in the arms.']),
    A(2, ['Watter van hierdie is onreëlmatige sterrestelsels?', 'Which of these are irregular galaxies?'], ['Die Magellaanse Wolke', 'The Magellanic Clouds'], [['Die Melkweg self', 'The Milky Way itself'], ['Die Andromeda-sterrestelsel', 'The Andromeda Galaxy'], ['Orion en die Skerpioen', 'Orion and the Scorpion']], ['Hulle het geen vaste vorm nie.', 'They have no fixed shape.']),
    A(2, ['Wat hou ’n sterrestelsel bymekaar?', 'What holds a galaxy together?'], ['Sy eie swaartekrag', 'Its own gravity'], [['Reuse-magnete', 'Giant magnets'], ['Die sonwind', 'The solar wind'], ['Die druk van sterlig', 'Starlight pressure']], ['Alle sterre trek aan mekaar.', 'All the stars pull on each other.']),
    A(2, ['Waar lê ons Son in die Melkweg?', 'Where does our Sun lie in the Milky Way?'], ['In ’n arm, halfpad van die middel af', 'In an arm, halfway out from the centre'], [['Reg in die middel, naby die swart gat', 'Right at the centre, near the black hole'], ['Ver buite die rand, in leë ruimte', 'Far beyond the edge, in empty space'], ['Buite die sterrestelsel, in die tussenruimte', 'Outside the galaxy, in intergalactic space']], ['Die Son is ongeveer 26 000 ligjaar van die middel.', 'The Sun is about 26 000 light-years from the centre.']),
    A(2, ['Watter sterrestelsel is die naaste groot spiraalstelsel aan die Melkweg?', 'Which galaxy is the nearest large spiral galaxy to the Milky Way?'], ['Andromeda', 'Andromeda'], [['Die Groot Magellaanse Wolk', 'The Large Magellanic Cloud'], ['Orion', 'Orion'], ['Sirius', 'Sirius']], ['Andromeda is ongeveer 2,5 miljoen ligjaar ver.', 'Andromeda is about 2.5 million light-years away.']),
    A(3, ['Hoekom lyk die Melkweg soos ’n band in die lug?', 'Why does the Milky Way look like a band in the sky?'], ['Ons is binne die plat skyf en kyk langs dit', 'We are inside the flat disc and look along it'], [['Dit is ’n lang dun wolk hoog in die Aarde se lug', 'It is a long thin cloud high in the Earth’s air'], ['Dit is die stert van ’n reuse-komeet in die lug', 'It is the tail of a giant comet in the sky'], ['Ons sien die hele skyf van voor af van buite', 'We see the whole disc face-on from outside']], ['In die ander rigtings kyk ons deur die dun skyf uit.', 'In other directions we look out through the thin disc.']),
    A(3, ['Wat het Hubble in die 1920’s getoon?', 'What did Hubble show in the 1920s?'], ['Andromeda is ’n sterrestelsel buite ons eie', 'Andromeda is a galaxy outside our own'], [['Die Son wentel een keer per jaar om die Aarde', 'The Sun orbits the Earth once every year'], ['Die Melkweg het geen swart gat in sy middel nie', 'The Milky Way has no black hole at its centre'], ['Die Maan is eintlik ’n klein planeet van die Son', 'The Moon is really a small planet of the Sun']], ['Hy het gesien dat dit te ver is om deel van die Melkweg te wees.', 'He saw that it is too far to be part of the Milky Way.']),
    A(3, ['Hoe lank neem die Son om een keer om die middel van die Melkweg te gaan?', 'How long does the Sun take to go once around the centre of the Milky Way?'], ['Ongeveer 230 miljoen jaar', 'About 230 million years'], [['Ongeveer 365 dae', 'About 365 days'], ['Ongeveer 1 000 jaar', 'About 1 000 years'], ['Ongeveer 230 duisend jaar', 'About 230 thousand years']], ['Dit word ’n galaktiese jaar genoem.', 'It is called a galactic year.']),
    A(3, ['Hoekom is die Karoo ’n goeie plek om die Melkweg te sien?', 'Why is the Karoo a good place to see the Milky Way?'], ['Die lug is baie donker, sonder stadsligte', 'The sky is very dark, without city lights'], [['Dit lê nader aan die Melkweg as ander plekke', 'It lies closer to the Milky Way than other places'], ['Dit het nooit wolke nie, selfs nie in die winter nie', 'It never has any clouds, even in winter'], ['Die Melkweg kan net van daar af gesien word', 'The Milky Way can be seen only from there']], ['Stadsligte maak die dowwe band onsigbaar.', 'City lights make the faint band invisible.']),
    A(3, ['Wat sal waarskynlik oor miljarde jare met Andromeda en die Melkweg gebeur?', 'What will probably happen to Andromeda and the Milky Way in billions of years?'], ['Hulle sal saamsmelt', 'They will merge'], [['Hulle sal bots en verdwyn', 'They will collide and vanish'], ['Hulle sal ver uitmekaar beweeg', 'They will move far apart'], ['Niks', 'Nothing']], ['Hulle beweeg na mekaar toe.', 'They are moving towards each other.']),
    A(3, ['Hoekom gebruik sterrekundiges radioteleskope om die Melkweg se middel te bestudeer?', 'Why do astronomers use radio telescopes to study the Milky Way’s centre?'], ['Radiogolwe gaan deur stof wat lig blokkeer', 'Radio waves pass through light-blocking dust'], [['Die middel gee niks anders as radiogolwe nie', 'The centre gives out nothing but radio waves'], ['Radioteleskope staan baie nader aan die middel', 'Radio telescopes sit much closer to the centre'], ['Daar is geen sterre nie, net donker stof', 'There are no stars there, only dark dust']], ['Stof versteek die middel vir ons oë.', 'Dust hides the centre from our eyes.']),
    A(4, ['Die Son het 4,6 miljard jaar gelede gevorm en wentel in 230 miljoen jaar een keer. Hoeveel rondtes het hy gedoen?', 'The Sun formed 4.6 billion years ago and orbits once in 230 million years. How many laps has it done?'], ['Ongeveer 20', 'About 20'], [['Ongeveer 2', 'About 2'], ['Ongeveer 200', 'About 200'], ['Ongeveer 2 000', 'About 2 000']], ['4 600 ÷ 230 = 20.', '4 600 ÷ 230 = 20.']),
    A(4, ['Die Melkweg het ongeveer 200 miljard sterre. As jy een per sekonde tel, hoe lank neem dit?', 'The Milky Way has about 200 billion stars. If you count one per second, how long does it take?'], ['Ongeveer 6 000 jaar', 'About 6 000 years'], [['Ongeveer 6 dae', 'About 6 days'], ['Ongeveer 6 jaar', 'About 6 years'], ['Ongeveer 6 miljoen jaar', 'About 6 million years']], ['200 miljard sekondes ÷ 31,5 miljoen sekondes per jaar ≈ 6 300 jaar.', '200 billion seconds ÷ 31.5 million seconds per year ≈ 6 300 years.']),
    A(4, ['Watter soort sterrestelsel het waarskynlik net ou, rooierige sterre?', 'Which kind of galaxy probably has only old, reddish stars?'], ['’n Elliptiese stelsel met min gas', 'An elliptical galaxy with little gas'], [['’n Spiraalstelsel met helder jong arms', 'A spiral galaxy with bright young arms'], ['’n Onreëlmatige stelsel vol gloeiende newels', 'An irregular galaxy full of glowing nebulae'], ['’n Sterrestelsel met net splinternuwe blou sterre', 'A galaxy with only brand-new blue stars']], ['Sonder gas word geen nuwe sterre gebore nie.', 'Without gas no new stars are born.']),
    A(4, ['Die Melkweg se straal is ongeveer 50 000 ligjaar en die Son is 26 000 ver van die middel. Hoeveel van die pad na buite is dit?', 'The Milky Way’s radius is about 50 000 light-years and the Sun is 26 000 from the centre. How much of the way out is that?'], ['Ongeveer die helfte', 'About half'], [['Ongeveer ’n tiende', 'About a tenth'], ['Amper heel buite', 'Almost at the edge'], ['Ongeveer ’n twintigste', 'About a twentieth']], ['26 000 is ongeveer die helfte van 50 000.', '26 000 is about half of 50 000.']),
    A(4, ['In watter rigting lyk die Melkweg-band die dikste en helderste?', 'In which direction does the Milky Way band look thickest and brightest?'], ['Na die middel toe (Boogskutter)', 'Towards the centre (Sagittarius)'], [['Na die Suiderkruis en die Wyser-sterre', 'Towards the Southern Cross and Pointers'], ['Reg weg van die middel, na Stier', 'Directly away from the centre, in Taurus'], ['Reg bo-oor jou, in alle seisoene', 'Straight overhead, whatever the season']], ['Daar is die meeste sterre in ons gesigslyn.', 'There are the most stars along our line of sight.']),
    A(5, ['’n Sterrestelsel het baie blou sterre. Wat sê dit?', 'A galaxy has many blue stars. What does this tell us?'], ['Daar het onlangs sterre gevorm; blou sterre leef kort', 'Stars formed recently; blue stars live briefly'], [['Dit is ’n baie ou sterrestelsel, miljarde jare oud', 'It is a very old galaxy, billions of years old'], ['Dit het sy gas opgebruik, so slegs blou sterre bly oor', 'It has run out of gas, so only blue stars remain'], ['Blou sterre is die koudste en leef die langste', 'Blue stars are the coldest and longest-lived']], ['Blou sterre is swaar en brand vinnig op.', 'Blue stars are heavy and burn out fast.']),
    A(5, ['As die Melkweg op ’n CD van 12 cm gemodelleer word, hoe dik sou die skyf wees (100 000 ligjaar wyd, 1 000 dik)?', 'If the Milky Way is modelled on a 12 cm CD, how thick would the disc be (100 000 light-years wide, 1 000 thick)?'], ['Ongeveer 1,2 mm', 'About 1.2 mm'], [['Ongeveer 12 cm', 'About 12 cm'], ['Ongeveer 12 mm', 'About 12 mm'], ['Ongeveer 0,01 mm', 'About 0.01 mm']], ['1 000 ÷ 100 000 = 1/100; 12 cm ÷ 100 = 1,2 mm.', '1 000 ÷ 100 000 = 1/100; 12 cm ÷ 100 = 1.2 mm.']),
    A(5, ['Andromeda is 2,5 miljoen ligjaar ver en die Melkweg 100 000 wyd. Hoekom het Hubble besluit dit lê buite ons stelsel?', 'Andromeda is 2.5 million light-years away and the Milky Way is 100 000 wide. Why did Hubble decide it lies outside our galaxy?'], ['Dit lê 25 keer verder as ons sterrestelsel wyd is', 'It lies 25 times farther than our galaxy is wide'], [['Dit is helderder as die Son en die Maan saam', 'It is brighter than the Sun and the Moon together'], ['Dit het ’n ander kleur as die Melkweg', 'It has a different colour from the Milky Way'], ['Dit beweeg te stadig om deel van die Melkweg te wees', 'It moves too slowly to be part of the Milky Way']], ['2 500 000 ÷ 100 000 = 25.', '2 500 000 ÷ 100 000 = 25.']),
  ],
};

const U13: Unit = {
  id: 'space-universe-size',
  title: B('Ligjare en die grootte van die heelal', 'Light-years and the size of the universe'),
  blurb: B('Kyk terug in die tyd deur na die sterre te kyk.', 'Look back in time by looking at the stars.'),
  pic: 'stopwatch',
  ages: ['9-11'],
  pages: [
    P(
      ['Die spoed van lig', 'The speed of light'],
      [
        'Lig beweeg teen ongeveer 300 000 km per sekonde. Niks beweeg vinniger nie. In een sekonde kan lig 7½ keer om die Aarde gaan. Dit bereik die Maan in ongeveer 1,3 sekondes en die Son in omtrent 8 minute. Selfs teen hierdie reusespoed neem dit baie lank om die sterre te bereik, omdat die ruimte so groot is.',
        'Light travels at about 300 000 km per second. Nothing moves faster. In one second light can go 7½ times around the Earth. It reaches the Moon in about 1.3 seconds and the Sun in about 8 minutes. Even at this huge speed it takes a very long time to reach the stars, because space is so big.',
      ],
      { pic: 'high-voltage' },
    ),
    P(
      ['Wat is ’n ligjaar?', 'What is a light-year?'],
      [
        '’n Ligjaar is die afstand wat lig in een jaar aflê. Dit is ’n eenheid van afstand, nie van tyd nie. Een ligjaar is ongeveer 9,5 miljoen miljoen km. Die naaste ster ná die Son, Proxima Centauri, is 4,2 ligjaar ver. Sirius is 8,6 ligjaar ver. Die ruimtetuig Voyager 1 (17 km/s) sou omtrent 75 000 jaar neem om by Proxima te kom.',
        'A light-year is the distance light travels in one year. It is a unit of distance, not of time. One light-year is about 9.5 million million km. The nearest star after the Sun, Proxima Centauri, is 4.2 light-years away. Sirius is 8.6 light-years away. The spacecraft Voyager 1 (17 km/s) would need about 75 000 years to reach Proxima.',
      ],
      { pic: 'rocket' },
    ),
    P(
      ['Terugkyk in die tyd', 'Looking back in time'],
      [
        'Lig neem tyd om te reis, dus sien ons alles soos dit was toe die lig vertrek het. Ons sien die Son soos hy 8 minute gelede was, Sirius van 8,6 jaar gelede en die Andromeda-sterrestelsel soos dit 2,5 miljoen jaar gelede was. Teleskope is dus tydmasjiene: hoe verder ons kyk, hoe verder terug in die verlede sien ons.',
        'Light takes time to travel, so we see everything as it was when the light left. We see the Sun as it was 8 minutes ago, Sirius from 8.6 years ago and the Andromeda galaxy as it was 2.5 million years ago. Telescopes are therefore time machines: the farther we look, the farther back in the past we see.',
      ],
      { pic: 'telescope', fun: ['Die James Webb-teleskoop sien sterrestelsels waarvan die lig meer as 13 miljard jaar gelede vertrek het.', 'The James Webb telescope sees galaxies whose light left more than 13 billion years ago.'] },
    ),
    P(
      ['’n Leer van grootte', 'A ladder of size'],
      [
        'Elke trap op die leer is baie keer groter. Maan: 1,3 ligsekondes. Son: 8 ligminute. Neptunus: 4 liguur. Naaste ster: 4,2 ligjaar. Melkweg: 100 000 ligjaar wyd. Andromeda: 2,5 miljoen ligjaar. Die waarneembare heelal, die deel waarvan die lig ons kon bereik, is ongeveer 93 miljard ligjaar wyd. Dit is nie ’n leer van gelyke treë nie, maar van baie keer groter.',
        'Each step of the ladder is many times bigger. Moon: 1.3 light-seconds. Sun: 8 light-minutes. Neptune: 4 light-hours. Nearest star: 4.2 light-years. Milky Way: 100 000 light-years wide. Andromeda: 2.5 million light-years. The observable universe, the part whose light could reach us, is about 93 billion light-years wide. It is not a ladder of equal steps, but of many-times-bigger steps.',
      ],
      {
        diagram: D(
          `<rect x="0" y="0" width="400" height="300" fill="#f4f7ff"/>
<polyline points="32,230 80,200 108,170 181,140 263,110 290,80 370,50" fill="none" stroke="#9aa6c8" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="32" cy="230" r="9" fill="#d9e6f2" stroke="#333" stroke-width="2"/>
<circle cx="80" cy="200" r="10" fill="#bcd6ee" stroke="#333" stroke-width="2"/>
<circle cx="108" cy="170" r="11" fill="#9fc5ea" stroke="#333" stroke-width="2"/>
<circle cx="181" cy="140" r="12" fill="#8ab0e6" stroke="#333" stroke-width="2"/>
<circle cx="263" cy="110" r="14" fill="#7a9ae0" stroke="#333" stroke-width="2"/>
<circle cx="290" cy="80" r="16" fill="#6b85d8" stroke="#333" stroke-width="2"/>
<circle cx="370" cy="50" r="19" fill="#5a6fd0" stroke="#333" stroke-width="2"/>
`,
          [
            ['moon', 32, 230, ['Maan', 'Moon'], ['1,3 ligsekondes ver.', '1.3 light-seconds away.']],
            ['sun', 80, 200, ['Son', 'Sun'], ['8 ligminute ver.', '8 light-minutes away.']],
            ['neptune', 108, 170, ['Neptunus', 'Neptune'], ['Ongeveer 4 liguur ver.', 'About 4 light-hours away.']],
            ['proxima', 181, 140, ['Proxima Centauri', 'Proxima Centauri'], ['4,2 ligjaar: die naaste ster ná die Son.', '4.2 light-years: the nearest star after the Sun.']],
            ['milkyway', 263, 110, ['Melkweg', 'Milky Way'], ['Ongeveer 100 000 ligjaar wyd.', 'About 100 000 light-years wide.']],
            ['andromeda', 290, 80, ['Andromeda', 'Andromeda'], ['2,5 miljoen ligjaar ver.', '2.5 million light-years away.']],
            ['universe', 370, 50, ['Waarneembare heelal', 'Observable universe'], ['Ongeveer 93 miljard ligjaar wyd.', 'About 93 billion light-years wide.']],
          ],
        ),
      },
    ),
    P(
      ['Die heelal brei uit', 'The universe is expanding'],
      [
        'Die heelal het omtrent 13,8 miljard jaar gelede met die Oerknal begin. Sedertdien rek die ruimte self uit, en sterrestelsels beweeg van mekaar af weg. Hoe verder ’n sterrestelsel is, hoe vinniger beweeg dit weg: twee keer so ver, ongeveer twee keer so vinnig. Omdat die ruimte uitgerek het terwyl lig gereis het, is die waarneembare heelal groter as 13,8 miljard ligjaar.',
        'The universe began about 13.8 billion years ago with the Big Bang. Since then space itself has been stretching, and galaxies move away from each other. The farther a galaxy is, the faster it moves away: twice as far, about twice as fast. Because space stretched while the light travelled, the observable universe is bigger than 13.8 billion light-years.',
      ],
      { pic: 'fireworks' },
    ),
  ],
  asks: [
    A(1, ['Wat is die vinnigste ding in die heelal?', 'What is the fastest thing in the universe?'], ['Lig', 'Light'], [['Klank', 'Sound'], ['’n Straalvliegtuig', 'A jet plane'], ['’n Komeet', 'A comet']], ['Niks beweeg vinniger as lig nie.', 'Nothing moves faster than light.']),
    A(1, ['Wat meet ’n ligjaar?', 'What does a light-year measure?'], ['Afstand', 'Distance'], [['Tyd', 'Time'], ['Helderheid', 'Brightness'], ['Gewig', 'Weight']], ['Dit is hoe ver lig in een jaar kom.', 'It is how far light travels in one year.']),
    A(1, ['Watter ster is die naaste aan ons ná die Son?', 'Which star is nearest to us after the Sun?'], ['Proxima Centauri', 'Proxima Centauri'], [['Sirius, die helderste ster', 'Sirius, the brightest star'], ['Betelgeuse in Orion', 'Betelgeuse in Orion'], ['Rigel, ’n blou superreus', 'Rigel, a blue supergiant']], ['Proxima is 4,2 ligjaar ver.', 'Proxima is 4.2 light-years away.']),
    A(1, ['Hoe lank neem sonlig om die Aarde te bereik?', 'How long does sunlight take to reach the Earth?'], ['Ongeveer 8 minute', 'About 8 minutes'], [['Ongeveer 8 sekondes', 'About 8 seconds'], ['Ongeveer 8 uur', 'About 8 hours'], ['Ongeveer 8 jaar', 'About 8 years']], ['Die Son is 150 miljoen km ver.', 'The Sun is 150 million km away.']),
    A(2, ['Is ’n ligjaar ’n eenheid van tyd of afstand?', 'Is a light-year a unit of time or distance?'], ['Afstand, al klink dit soos tyd', 'Distance, though it sounds like time'], [['Tyd, want die woord “jaar” is daarin', 'Time, because the word “year” is in it'], ['Albei ewe veel, afhangend van die ster', 'Both equally, depending on the star'], ['Spoed, hoe vinnig lig beweeg', 'Speed, how fast light moves']], ['Dit is hoe ver lig in ’n jaar kom.', 'It is how far light goes in a year.']),
    A(2, ['Wat sien ons wanneer ons na ’n ver sterrestelsel kyk?', 'What do we see when we look at a far galaxy?'], ['Dit soos dit lank gelede was', 'It as it was long ago'], [['Dit soos dit nou is', 'It as it is now'], ['Dit soos dit in die toekoms sal wees', 'It as it will be in the future'], ['’n Spieëlbeeld van die Aarde', 'A mirror image of the Earth']], ['Die lig het lank geneem om hier te kom.', 'The light took a long time to get here.']),
    A(2, ['Hoe oud is die heelal ongeveer?', 'About how old is the universe?'], ['13,8 miljard jaar', '13.8 billion years'], [['13,8 miljoen jaar', '13.8 million years'], ['4,6 miljard jaar', '4.6 billion years'], ['138 miljard jaar', '138 billion years']], ['Dit het met die Oerknal begin.', 'It began with the Big Bang.']),
    A(2, ['Wat is die Oerknal?', 'What is the Big Bang?'], ['Die begin van die heelal', 'The beginning of the universe'], [['Die ontploffing van een reuse-ster', 'The explosion of one enormous star'], ['Die dawerende klank van ’n meteoriet', 'The booming sound of a meteorite'], ['Die gewelddadige vorming van die Maan', 'The violent formation of the Moon']], ['Die heelal het toe begin uitbrei.', 'The universe then began to expand.']),
    A(2, ['Wat is die waarneembare heelal?', 'What is the observable universe?'], ['Die deel waarvan die lig ons bereik het', 'The part whose light has reached us'], [['Net die deel binne die sonnestelsel', 'Only the part inside the solar system'], ['Alles wat ons met die blote oog kan sien', 'Whatever we can see with the naked eye'], ['Net die deel binne die Melkweg', 'Only the part inside the Milky Way']], ['Verder af het die lig ons nog nie bereik nie.', 'Farther away the light has not yet reached us.']),
    A(2, ['Wat rek uit terwyl die heelal uitbrei?', 'What is stretching as the universe expands?'], ['Die ruimte self', 'Space itself'], [['Net die sterre', 'Only the stars'], ['Net die planete', 'Only the planets'], ['Die Aarde', 'The Earth']], ['Sterrestelsels beweeg weg omdat die ruimte tussen hulle groei.', 'Galaxies move apart because the space between them grows.']),
    A(3, ['Die lig van Andromeda is 2,5 miljoen jaar oud. Wat beteken dit?', 'The light from Andromeda is 2.5 million years old. What does this mean?'], ['Ons sien dit soos 2,5 miljoen jaar gelede', 'We see it as it was 2.5 million years ago'], [['Andromeda self is net 2,5 miljoen jaar oud', 'Andromeda itself is only 2.5 million years old'], ['Die lig het eers gister Andromeda verlaat', 'The light only just left Andromeda yesterday'], ['Andromeda bestaan vandag glad nie meer nie', 'Andromeda no longer exists today at all']], ['Die lig het so lank gereis.', 'The light has travelled that long.']),
    A(3, ['Sirius is 8,6 ligjaar ver. As hy nou skielik verdwyn, wanneer sien ons dit?', 'Sirius is 8.6 light-years away. If it suddenly vanished now, when would we notice?'], ['Oor 8,6 jaar', 'In 8.6 years'], [['Dadelik', 'Immediately'], ['Oor 8,6 minute', 'In 8.6 minutes'], ['Oor 8,6 miljoen jaar', 'In 8.6 million years']], ['Die laaste lig is nog onderweg.', 'The last light is still on its way.']),
    A(3, ['Hoekom word teleskope “tydmasjiene” genoem?', 'Why are telescopes called “time machines”?'], ['Hoe verder hulle kyk, hoe ouer die lig', 'The farther they look, the older the light'], [['Hulle laat tyd vir die persoon wat kyk stadiger loop', 'They make time run slower for the person looking'], ['Hulle kan vooruit na die toekoms kyk', 'They can look forward into the future'], ['Hulle bevat horlosies wat vorige tye wys', 'They contain clocks showing past times']], ['Ver beteken lank gelede.', 'Far means long ago.']),
    A(3, ['Hoekom kan ons nie na ander sterre reis nie?', 'Why can we not travel to other stars?'], ['Te ver: Voyager 1 sou 75 000 jaar neem', 'Too far: Voyager 1 would need 75 000 years'], [['Lig kan nie sterre bereik nie, so geen tuig kan nie', 'Light cannot reach stars, so no craft can either'], ['Sterre bestaan nie regtig nie; dis net beelde', 'Stars do not really exist; they are only images'], ['Die Maan versper die pad uit ons sonnestelsel', 'The Moon blocks the way out of our solar system']], ['Ons ruimtetuie is baie stadiger as lig.', 'Our spacecraft are much slower than light.']),
    A(3, ['Hoeveel keer kan lig in een sekonde om die Aarde gaan (omtrek 40 000 km)?', 'How many times can light go around the Earth in one second (circumference 40 000 km)?'], ['Ongeveer 7½ keer', 'About 7½ times'], [['Ongeveer 1 keer', 'About once'], ['Ongeveer 75 keer', 'About 75 times'], ['Ongeveer 750 keer', 'About 750 times']], ['300 000 ÷ 40 000 = 7,5.', '300 000 ÷ 40 000 = 7.5.']),
    A(3, ['Hoe lank is die vertraging in ’n gesprek tussen die Aarde en ’n ruimtevaarder op die Maan (heen en terug)?', 'How long is the delay in a conversation between the Earth and an astronaut on the Moon (there and back)?'], ['Ongeveer 2,6 sekondes', 'About 2.6 seconds'], [['Ongeveer 1,3 minute', 'About 1.3 minutes'], ['Glad geen vertraging, dis oombliklik', 'No delay at all, it is instant'], ['Ongeveer 8 minute', 'About 8 minutes']], ['1,3 s × 2 = 2,6 s.', '1.3 s × 2 = 2.6 s.']),
    A(4, ['Lig neem 1,3 sekondes na die Maan teen 300 000 km/s. Hoe ver is die Maan ongeveer?', 'Light takes 1.3 seconds to the Moon at 300 000 km/s. About how far is the Moon?'], ['390 000 km', '390 000 km'], [['39 000 km', '39 000 km'], ['3 900 000 km', '3 900 000 km'], ['390 km', '390 km']], ['1,3 × 300 000 = 390 000.', '1.3 × 300 000 = 390 000.']),
    A(4, ['Ongeveer hoeveel km is een ligjaar?', 'About how many km is one light-year?'], ['9,5 miljoen miljoen km', '9.5 million million km'], [['300 000 km per sekonde', '300 000 km per second'], ['150 miljoen km, tot by die Son', '150 million km, to the Sun'], ['Ongeveer 9,5 miljard km in totaal', 'About 9.5 billion km in total']], ['300 000 km/s × 31,5 miljoen s per jaar ≈ 9,5 miljoen miljoen.', '300 000 km/s × 31.5 million s per year ≈ 9.5 million million.']),
    A(4, ['’n Ster 100 ligjaar ver ontplof vandag. Wanneer sien ons dit?', 'A star 100 light-years away explodes today. When will we see it?'], ['Oor ongeveer 100 jaar', 'In about 100 years'], [['Dadelik, vandag nog', 'Right away today'], ['Môre, oor ongeveer ’n dag', 'Tomorrow, in about a day'], ['Oor ongeveer 100 dae vanaf nou', 'In about 100 days’ time']], ['Die lig reis 100 jaar lank.', 'The light travels for 100 years.']),
    A(4, ['Voyager 1 beweeg 17 km/s en lig 300 000 km/s. Hoeveel keer stadiger is Voyager?', 'Voyager 1 moves at 17 km/s and light at 300 000 km/s. How many times slower is Voyager?'], ['Ongeveer 17 000 keer', 'About 17 000 times'], [['Ongeveer 17 keer', 'About 17 times'], ['Ongeveer 170 keer', 'About 170 times'], ['Ongeveer 1,7 miljoen keer', 'About 1.7 million times']], ['300 000 ÷ 17 ≈ 17 600.', '300 000 ÷ 17 ≈ 17 600.']),
    A(4, ['Voyager 1 is ongeveer 23 liguur van die Aarde af. Wat is die kortste tyd vir ’n bevel en antwoord?', 'Voyager 1 is about 23 light-hours from Earth. What is the shortest time for a command and its reply?'], ['Ongeveer 46 uur', 'About 46 hours'], [['Ongeveer 23 minute', 'About 23 minutes'], ['Ongeveer 23 uur', 'About 23 hours'], ['Ongeveer 23 sekondes', 'About 23 seconds']], ['Heen en terug: 2 × 23 = 46 uur.', 'There and back: 2 × 23 = 46 hours.']),
    A(5, ['Die heelal is 13,8 miljard jaar oud, maar die waarneembare heelal is ongeveer 46 miljard ligjaar in elke rigting. Hoe kan dit?', 'The universe is 13.8 billion years old, yet the observable universe is about 46 billion light-years in each direction. How can this be?'], ['Die ruimte het uitgerek terwyl lig gereis het', 'Space stretched while light travelled'], [['Lig het ’n rukkie vinniger as sy eie spoed gereis', 'Light travelled faster than light for a while'], ['Die heelal is eintlik 46 miljard jaar oud', 'The universe is really 46 billion years old'], ['Die getalle is bloot ’n eenvoudige drukfout', 'The numbers are simply a printing mistake']], ['Die afstand groei terwyl die lig onderweg is.', 'The distance grows while the light is on its way.']),
    A(5, ['Sterrestelsel A is twee keer so ver as B. Ongeveer hoe vinnig beweeg A weg in vergelyking met B?', 'Galaxy A is twice as far as B. About how fast is A moving away compared with B?'], ['Ongeveer twee keer so vinnig', 'About twice as fast'], [['Ongeveer half so vinnig as B', 'About half as fast as B'], ['Presies ewe vinnig as B', 'Exactly equally fast as B'], ['Ongeveer vier keer stadiger as B', 'About four times slower than B']], ['Verder beteken vinniger wegbeweeg.', 'Farther means moving away faster.']),
    A(5, ['Die JWST sien ’n sterrestelsel met lig van 13 miljard jaar oud. Hoe oud was die heelal toe daardie lig vertrek het?', 'The JWST sees a galaxy with light that is 13 billion years old. How old was the universe when that light left?', ], ['Ongeveer 0,8 miljard jaar', 'About 0.8 billion years'], [['Ongeveer 13 miljard jaar', 'About 13 billion years'], ['Ongeveer 26,8 miljard jaar', 'About 26.8 billion years'], ['Ongeveer 13,8 miljard jaar', 'About 13.8 billion years']], ['13,8 − 13 = 0,8 miljard jaar.', '13.8 − 13 = 0.8 billion years.']),
  ],
};

export const UNITS_SPACE2: Unit[] = [U8, U9, U10, U11, U12, U13];
