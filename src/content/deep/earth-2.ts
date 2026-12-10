// Deep course "earth": units 1–13 (E1 = content agent 13). Lessons in Afrikaans and English, then questions.
import { B } from './kit';
import type { Ask, Diagram, Page, Unit } from './kit';

type P2 = [string, string];
const k = (hard: 1 | 2 | 3 | 4 | 5, q: P2, a: P2, w: [P2, P2, P2], why: P2): Ask => ({
  q: B(...q),
  a: B(...a),
  wrong: [B(...w[0]), B(...w[1]), B(...w[2])],
  why: B(...why),
  hard,
});
const pg = (title: P2, text: P2, pic?: string, fun?: P2, diagram?: Diagram): Page => ({
  title: B(...title),
  text: B(...text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: B(...fun) } : {}),
  ...(diagram ? { diagram } : {}),
});
const dg = (svg: string, parts: Array<[string, number, number, P2, P2]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, n, i]) => ({ id, x, y, name: B(...n), info: B(...i) })),
});

export const UNITS_EARTH2: Unit[] = [
  {
    id: 'earth-fossils',
    title: B(`Fossiele en diep tyd`, `Fossils and deep time`),
    blurb: B(`Van dinosourusse tot die Bakermat van die Mensdom.`, `From dinosaurs to the Cradle of Humankind.`),
    pic: 'sauropod',
    ages: ['9-11'],
    pages: [
      pg(
        [`Hoe 'n fossiel vorm`, `How a fossil forms`],
        [
          `'n Fossiel is die bewaarde oorblyfsel of spoor van 'n dier of plant van lank gelede. Dit gebeur selde. Die dier moet vinnig onder modder, sand of as begrawe word, sodat aasvreters en bakterieë dit nie vernietig nie. Die sagte dele verrot, maar harde dele soos bene en skulpe word stadig deur minerale vervang. Die sediment word gesteente. Later bring erosie die fossiel weer aan die lig.`,
          `A fossil is the preserved remains or trace of an animal or plant from long ago. This rarely happens. The animal must be buried quickly under mud, sand or ash, so that scavengers and bacteria do not destroy it. The soft parts rot, but hard parts such as bones and shells are slowly replaced by minerals. The sediment becomes rock. Later, erosion brings the fossil back to the surface.`,
        ],
        `bone`,
        [`Daar is ook spoorfossiele soos voetspore, nesse en uitwerpsels. Hulle wys hoe diere geleef en beweeg het.`, `There are also trace fossils such as footprints, burrows and droppings. They show how animals lived and moved.`],
      ),
      pg(
        [`Die Bakermat van die Mensdom`, `The Cradle of Humankind`],
        [
          `Naby Johannesburg lê die Bakermat van die Mensdom, 'n Wêrelderfenisgebied sedert 1999. In grotte soos Sterkfontein is baie fossiele van vroeë mensfamilie gevind. "Mev. Ples", 'n skedel van Australopithecus africanus, is ongeveer 2 miljoen jaar oud. "Little Foot" is 'n byna volledige skelet van ongeveer 3,6 miljoen jaar. In 2013 is 'n nuwe spesie, Homo naledi, in die Rising Star-grot gevind.`,
          `Near Johannesburg lies the Cradle of Humankind, a World Heritage Site since 1999. In caves such as Sterkfontein, many fossils of early human relatives have been found. "Mrs Ples", a skull of Australopithecus africanus, is about 2 million years old. "Little Foot" is a nearly complete skeleton of about 3.6 million years. In 2013 a new species, Homo naledi, was found in the Rising Star cave.`,
        ],
        `bone`,
        [`Die Bakermat het van die rykste plekke ter wêreld vir vroeë mensfossiele geblyk.`, `The Cradle has proved to be one of the richest places in the world for early human fossils.`],
      ),
      pg(
        [`Dinosourusse en die Karoo`, `Dinosaurs and the Karoo`],
        [
          `Dinosourusse het van ongeveer 230 tot 66 miljoen jaar gelede geleef. Hulle het uitgesterf toe 'n reuse-asteroïed die Aarde getref het. Voëls is lewende afstammelinge van dinosourusse. In die Vrystaat is eiers en embrio's van Massospondylus (ongeveer 200 miljoen jaar oud) gevind. Die Karoo het diktes afsettingsgesteente wat nie deur plantegroei bedek is nie; daar is baie fossiele van reptiele wat ouer as die dinosourusse is.`,
          `Dinosaurs lived from about 230 to 66 million years ago. They died out when a giant asteroid hit the Earth. Birds are living descendants of dinosaurs. In the Free State, eggs and embryos of Massospondylus (about 200 million years old) have been found. The Karoo has thick layers of sedimentary rock that are not covered by plants; there are many fossils of reptiles that are older than the dinosaurs.`,
        ],
        `t-rex`,
      ),
      pg(
        [`Die geologiese tydskaal`, `The geological time scale`],
        [
          `Die Aarde is ongeveer 4,6 miljard jaar oud. Geoloë verdeel die tyd in eras. Die Prekambrium (tot 541 miljoen jaar gelede) is ongeveer 88 % van alles, maar daar is min fossiele, want die lewe was klein en sag. Die Paleosoïkum (541–252): visse, trilobiete, eerste landplante. Die Mesosoïkum (252–66): dinosourusse. Die Senosoïkum (66 tot nou): soogdiere en mense. As die Aarde se geskiedenis een jaar was, sou mense net die laaste halfuur van 31 Desember verskyn.`,
          `The Earth is about 4.6 billion years old. Geologists divide time into eras. The Precambrian (until 541 million years ago) is about 88 % of all of it, but it has few fossils, because life was small and soft. The Palaeozoic (541–252): fish, trilobites, the first land plants. The Mesozoic (252–66): dinosaurs. The Cenozoic (66 to now): mammals and humans. If Earth's history were one year, humans would only appear in the last half hour of 31 December.`,
        ],
        `hourglass-not-done`,
        undefined,
        dg(
          `<path d="M200 150 L200 40 A110 110 0 1 1 125.8 68.8 Z" fill="#d9d4cc" stroke="#333" stroke-width="2"/>
<path d="M200 150 L125.8 68.8 A110 110 0 0 1 162.7 46.5 Z" fill="#b9e3c6" stroke="#333" stroke-width="2"/>
<path d="M200 150 L162.7 46.5 A110 110 0 0 1 189.6 40.5 Z" fill="#f4a8a8" stroke="#333" stroke-width="2"/>
<path d="M200 150 L189.6 40.5 A110 110 0 0 1 200 40 Z" fill="#a9cdf0" stroke="#333" stroke-width="2"/>`,
          [
            [`pre`, 235, 185, [`Prekambrium`, `Precambrian`], [`Tot 541 miljoen jaar gelede: ongeveer 88 % van die Aarde se geskiedenis. Eenvoudige, sagte lewe.`, `Until 541 million years ago: about 88 % of Earth's history. Simple, soft life.`]],
            [`paleo`, 148, 64, [`Paleosoïkum`, `Palaeozoic`], [`541–252 miljoen jaar gelede: visse, trilobiete en die eerste landplante.`, `541–252 million years ago: fish, trilobites and the first land plants.`]],
            [`meso`, 181, 64, [`Mesosoïkum`, `Mesozoic`], [`252–66 miljoen jaar gelede: die tyd van die dinosourusse.`, `252–66 million years ago: the age of the dinosaurs.`]],
            [`ceno`, 196, 55, [`Senosoïkum`, `Cenozoic`], [`66 miljoen jaar gelede tot vandag: soogdiere, en later mense.`, `66 million years ago until today: mammals, and later humans.`]],
          ],
        ),
      ),
      pg(
        [`Hoe lees ons die rotse?`, `How do we read the rocks?`],
        [
          `Lae in afsettingsgesteente lê gewoonlik soos 'n stapel boeke: die onderste lae is die oudste. As jy 'n fossiel in 'n laag vind, kan jy sê hoe oud dit relatief is. Fossiele van seeskulpe op 'n droë plek wys dat dit eens onder die see was. Hoe dieper jy delf, hoe verder terug in die tyd gaan jy.`,
          `Layers in sedimentary rock usually lie like a pile of books: the lowest layers are the oldest. If you find a fossil in a layer, you can tell how old it is relative to others. Fossil seashells in a dry place show that it was once under the sea. The deeper you dig, the further back in time you go.`,
        ],
        `microscope`,
      ),
    ],
    asks: [
      k(1, [`Wat is 'n fossiel?`, `What is a fossil?`], [`Die bewaarde oorblyfsel of spoor van 'n dier of plant van lank gelede`, `The preserved remains or trace of an animal or plant from long ago`], [[`'n Soort diamant`, `A kind of diamond`], [`'n Lewende dier in 'n klip`, `A living animal inside a stone`], [`Enige ou klip`, `Any old stone`]], [`Fossiele is bewys van lewe van lank gelede.`, `Fossils are evidence of life long ago.`]),
      k(1, [`Watter dele van 'n dier word die maklikste fossiele?`, `Which parts of an animal most easily become fossils?`], [`Harde dele soos bene en skulpe`, `Hard parts such as bones and shells`], [[`Vel en spiere`, `Skin and muscles`], [`Bloed`, `Blood`], [`Die sagte organe`, `The soft organs`]], [`Sagte dele verrot gou, harde dele hou langer.`, `Soft parts rot quickly, hard parts last longer.`]),
      k(1, [`In watter provinsie lê die Bakermat van die Mensdom?`, `In which province does the Cradle of Humankind lie?`], [`Gauteng (naby Johannesburg)`, `Gauteng (near Johannesburg)`], [[`Wes-Kaap`, `Western Cape`], [`KwaZulu-Natal`, `KwaZulu-Natal`], [`Limpopo`, `Limpopo`]], [`Dit lê naby Johannesburg, in Gauteng en Noordwes.`, `It lies near Johannesburg, in Gauteng and North West.`]),
      k(1, [`Wanneer het die dinosourusse uitgesterf?`, `When did the dinosaurs die out?`], [`Ongeveer 66 miljoen jaar gelede`, `About 66 million years ago`], [[`Ongeveer 66 000 jaar gelede`, `About 66 000 years ago`], [`Ongeveer 66 jaar gelede`, `About 66 years ago`], [`Ongeveer 6 miljard jaar gelede`, `About 6 billion years ago`]], [`Dit is die einde van die Mesosoïkum.`, `This is the end of the Mesozoic.`]),
      k(2, [`Hoekom moet 'n dier vinnig begrawe word om 'n fossiel te word?`, `Why must an animal be buried quickly to become a fossil?`], [`Dit beskerm die oorblyfsels teen aasvreters en verrotting.`, `It protects the remains from scavengers and rotting.`], [[`Gruis maak die bene groter.`, `Sand makes the bones bigger.`], [`Dit verander die dier in goud.`, `It turns the animal into gold.`], [`Dit hou die dier lewendig.`, `It keeps the animal alive.`]], [`Aasvreters en bakterieë sou anders die oorblyfsels vernietig.`, `Otherwise scavengers and bacteria would destroy the remains.`]),
      k(2, [`Watter een is 'n spoorfossiel?`, `Which one is a trace fossil?`], [`'n Dinosourus se voetspoor`, `A dinosaur footprint`], [[`'n Tand`, `A tooth`], [`'n Skedel`, `A skull`], [`'n Skulp`, `A shell`]], [`'n Spoorfossiel is nie die dier self nie, maar 'n teken van wat dit gedoen het.`, `A trace fossil is not the animal itself but a sign of what it did.`]),
      k(2, [`In watter soort gesteente word fossiele gewoonlik gevind?`, `In which kind of rock are fossils usually found?`], [`Afsettingsgesteente`, `Sedimentary rock`], [[`Stollingsgesteente`, `Igneous rock`], [`Magma`, `Magma`], [`Metamorfe gesteente`, `Metamorphic rock`]], [`Dooie diere word saam met sediment begrawe.`, `Dead animals are buried together with sediment.`]),
      k(2, [`Wat is die regte volgorde van eras, van oud tot jonk?`, `What is the right order of eras, from oldest to youngest?`], [`Paleosoïkum, Mesosoïkum, Senosoïkum`, `Palaeozoic, Mesozoic, Cenozoic`], [[`Mesosoïkum, Paleosoïkum, Senosoïkum`, `Mesozoic, Palaeozoic, Cenozoic`], [`Senosoïkum, Mesosoïkum, Paleosoïkum`, `Cenozoic, Mesozoic, Palaeozoic`], [`Mesosoïkum, Senosoïkum, Paleosoïkum`, `Mesozoic, Cenozoic, Palaeozoic`]], [`Paleo is oud, meso is middel, ceno is nuut.`, `Palaeo is old, meso is middle, ceno is new.`]),
      k(2, [`In watter era het dinosourusse geleef?`, `In which era did dinosaurs live?`], [`Mesosoïkum`, `Mesozoic`], [[`Paleosoïkum`, `Palaeozoic`], [`Senosoïkum`, `Cenozoic`], [`Prekambrium`, `Precambrian`]], [`Die Mesosoïkum was die eeu van reptiele.`, `The Mesozoic was the age of reptiles.`]),
      k(2, [`Hoe oud is die Aarde ongeveer?`, `About how old is the Earth?`], [`4,6 miljard jaar`, `4.6 billion years`], [[`4,6 miljoen jaar`, `4.6 million years`], [`46 000 jaar`, `46 000 years`], [`460 miljard jaar`, `460 billion years`]], [`4,6 miljard is 4 600 miljoen.`, `4.6 billion is 4 600 million.`]),
      k(3, [`Hoekom word die meeste diere nooit fossiele nie?`, `Why do most animals never become fossils?`], [`Hulle word geëet of verrot voor hulle begrawe word.`, `They are eaten or rot before they can be buried.`], [[`Fossiele vorm net uit ys.`, `Fossils form only from ice.`], [`Diere se bene is te sag.`, `Animals' bones are too soft.`], [`Fossiele vorm net uit reuse-diere.`, `Fossils form only from giant animals.`]], [`Die regte toestande is skaars, daarom is fossiele spesiaal.`, `The right conditions are rare, which is why fossils are special.`]),
      k(3, [`"Mev. Ples" van Sterkfontein is die skedel van wie?`, `Who is "Mrs Ples" of Sterkfontein the skull of?`], [`'n Vroeë mensfamilielid, Australopithecus africanus`, `An early human relative, Australopithecus africanus`], [[`'n Dinosourus`, `A dinosaur`], [`'n Mammoet`, `A mammoth`], [`'n Moderne mens`, `A modern human`]], [`Sy is ongeveer 2 miljoen jaar oud.`, `She is about 2 million years old.`]),
      k(3, [`Wat is die lewende afstammelinge van dinosourusse?`, `What are the living descendants of dinosaurs?`], [`Voëls`, `Birds`], [[`Krokodille alleen`, `Crocodiles only`], [`Slange`, `Snakes`], [`Visse`, `Fish`]], [`Voëls het uit klein vleisetende dinosourusse ontwikkel.`, `Birds evolved from small meat-eating dinosaurs.`]),
      k(3, [`Hoekom is die Karoo ryk aan fossiele?`, `Why is the Karoo rich in fossils?`], [`Dit het dik afsettingslae wat nie deur plantegroei bedek is nie.`, `It has thick sedimentary layers that are not covered by plants.`], [[`Daar het meer dinosourusse as elders gewoon.`, `More dinosaurs lived there than anywhere else.`], [`Vulkane het die fossiele daar gebring.`, `Volcanoes brought the fossils there.`], [`Die grond is in die sonlig gebak.`, `The ground was baked by sunlight.`]], [`Die rots lê bloot, so fossiele kan gesien word.`, `The rock is exposed, so fossils can be seen.`]),
      k(3, [`As die Aarde se geskiedenis een jaar was, wanneer verskyn mense?`, `If Earth's history were one year, when would humans appear?`], [`In die laaste halfuur van 31 Desember`, `In the last half hour of 31 December`], [[`In Januarie`, `In January`], [`In Junie`, `In June`], [`Op 1 Desember`, `On 1 December`]], [`Mense is baie nuut op die Aarde se tydlyn.`, `Humans are very new on Earth's timeline.`]),
      k(3, [`In 'n rotswand lê fossiel A onder fossiel B. Wat kan jy sê?`, `In a rock wall fossil A lies beneath fossil B. What can you say?`], [`A is gewoonlik ouer as B.`, `A is usually older than B.`], [[`A is jonger as B.`, `A is younger than B.`], [`A en B is ewe oud.`, `A and B are the same age.`], [`Dit kan niks sê nie.`, `It tells you nothing.`]], [`Onderste lae is eers neergelê.`, `The bottom layers were laid down first.`]),
      k(4, [`Dinosourusse het 66 miljoen jaar gelede uitgesterf en Homo sapiens bestaan ongeveer 0,3 miljoen jaar. Hoeveel keer langer gelede is die dinosourusse se einde?`, `Dinosaurs died out 66 million years ago and Homo sapiens has existed for about 0.3 million years. How many times longer ago was the end of the dinosaurs?`], [`Ongeveer 200 keer`, `About 200 times`], [[`Ongeveer 20 keer`, `About 20 times`], [`Ongeveer 2 000 keer`, `About 2 000 times`], [`Ongeveer 20 000 keer`, `About 20 000 times`]], [`66 ÷ 0,3 = 220.`, `66 ÷ 0.3 = 220.`]),
      k(4, [`Trilobiet-fossiele lê in die onderste laag, dinosourusbene in die middelste en 'n mammoet in die boonste. Watter slotsom is geregverdig?`, `Trilobite fossils lie in the bottom layer, dinosaur bones in the middle and a mammoth in the top. Which conclusion is justified?`], [`Trilobiete het voor die dinosourusse geleef, en dinosourusse voor die mammoet.`, `Trilobites lived before dinosaurs, and dinosaurs before the mammoth.`], [[`Dinosourusse het voor trilobiete geleef.`, `Dinosaurs lived before trilobites.`], [`Alles het gelyktydig geleef.`, `All lived at the same time.`], [`Die mammoet is die oudste.`, `The mammoth is the oldest.`]], [`Onderste lae is ouer.`, `Lower layers are older.`]),
      k(4, [`Seeskulp-fossiele word ver van die see in 'n droë rotswand gevind. Wat dui dit aan?`, `Fossil seashells are found in a dry rock wall far from the sea. What does this suggest?`], [`Die plek was eens onder die see.`, `The place was once under the sea.`], [[`Seediere het daar gewoon in woestyne.`, `Sea animals lived in deserts.`], [`Voëls het die skulpe daar gelos.`, `Birds left the shells there.`], [`Mense het dit daar gesit.`, `People put them there.`]], [`Die rots het uit seesediment gevorm.`, `The rock formed from sea sediment.`]),
      k(4, [`Twee diere sterf: een op 'n droë woestynoppervlak, een in 'n modderige riviermonding. Watter een word waarskynlik 'n fossiel?`, `Two animals die: one on a dry desert surface, one in a muddy river mouth. Which is more likely to become a fossil?`], [`Die een in die riviermonding, want modder begrawe dit gou.`, `The one in the river mouth, because mud buries it quickly.`], [[`Die een in die woestyn, want dit is warm.`, `The one in the desert, because it is warm.`], [`Albei ewe waarskynlik.`, `Both equally likely.`], [`Nie een nie.`, `Neither.`]], [`Vinnige begrawing is nodig.`, `Quick burial is needed.`]),
      k(4, [`Die drie eras: Paleosoïkum 541–252, Mesosoïkum 252–66, Senosoïkum 66–0 (miljoen jaar gelede). Watter een was die langste?`, `The three eras: Palaeozoic 541–252, Mesozoic 252–66, Cenozoic 66–0 (million years ago). Which lasted longest?`], [`Die Paleosoïkum`, `The Palaeozoic`], [[`Die Mesosoïkum`, `The Mesozoic`], [`Die Senosoïkum`, `The Cenozoic`], [`Almal ewe lank`, `All equally long`]], [`541 − 252 = 289; 252 − 66 = 186; 66 − 0 = 66.`, `541 − 252 = 289; 252 − 66 = 186; 66 − 0 = 66.`]),
      k(5, [`Dinosourusse het ongeveer 165 miljoen jaar bestaan en Homo sapiens ongeveer 300 000 jaar. Hoeveel keer langer?`, `Dinosaurs existed for about 165 million years and Homo sapiens for about 300 000 years. How many times longer?`], [`Ongeveer 550 keer`, `About 550 times`], [[`Ongeveer 55 keer`, `About 55 times`], [`Ongeveer 5 keer`, `About 5 times`], [`Ongeveer 5 500 keer`, `About 5 500 times`]], [`165 000 000 ÷ 300 000 = 550.`, `165 000 000 ÷ 300 000 = 550.`]),
      k(5, [`'n Leerling sê Mev. Ples en 'n Massospondylus het eens saam geleef. Hoekom is dit verkeerd?`, `A learner says Mrs Ples and a Massospondylus once lived together. Why is that wrong?`], [`Hulle het ongeveer 200 miljoen jaar uitmekaar geleef.`, `They lived about 200 million years apart.`], [[`Hulle het in verskillende lande gewoon.`, `They lived in different countries.`], [`Een was 'n plant.`, `One was a plant.`], [`Albei het gelyktydig uitgesterf.`, `Both died out at the same time.`]], [`Massospondylus is ongeveer 200 miljoen jaar oud, Mev. Ples 2 miljoen.`, `Massospondylus is about 200 million years old, Mrs Ples 2 million.`]),
      k(5, [`Hoekom is daar min fossiele uit die Prekambrium, al is dit 88 % van die Aarde se geskiedenis?`, `Why are there few fossils from the Precambrian, although it is 88 % of Earth's history?`], [`Die lewe was klein en sag, en baie ou rots is verander of vernietig.`, `Life was small and soft, and much old rock has been changed or destroyed.`], [[`Daar was geen lewe nie.`, `There was no life.`], [`Fossiele vorm net in die Mesosoïkum.`, `Fossils form only in the Mesozoic.`], [`Die fossiele is almal na die maan geneem.`, `The fossils were all taken to the Moon.`]], [`Sagte lewe verrot sonder spoor, en ou gesteente word verander of gesmelt.`, `Soft life rots without a trace, and old rock gets changed or melted.`]),
    ],
  },
  {
    id: 'earth-soil',
    title: B(`Grond en erosie`, `Soil and erosion`),
    blurb: B(`Die dun laag wat ons almal voed, en hoe dit wegspoel.`, `The thin layer that feeds us all, and how it washes away.`),
    pic: 'seedling',
    ages: ['9-11'],
    pages: [
      pg(
        [`Waaruit bestaan grond?`, `What is soil made of?`],
        [
          `Grond is meer as net fyn klip. Dit bestaan uit verweerde rotsstukkies, humus (dooie, verrottende plante en diere), water, lug en lewende dinge soos erdwurms, swamme en bakterieë. Erdwurms meng die grond en maak gangetjies waardeur water en lug kan beweeg. Dit neem honderde tot duisende jare om net 1 cm grond te vorm.`,
          `Soil is more than just fine rock. It is made of weathered rock pieces, humus (dead, rotting plants and animals), water, air and living things such as earthworms, fungi and bacteria. Earthworms mix the soil and make tunnels through which water and air can move. It takes hundreds to thousands of years to form just 1 cm of soil.`,
        ],
        `seedling`,
      ),
      pg(
        [`Die lae van die grond`, `The layers of the soil`],
        [
          `As jy 'n gat grawe, sien jy lae. Bo is die bogrond: donker, vol humus en wortels, die beste laag vir plante. Daaronder lê die ondergrond: ligter, met minder humus, maar vol minerale wat afgewas het. Dan kom verweerde rots en uiteindelik die vaste vasterots (grondgesteente) waaruit grond oor lank tyd gevorm het.`,
          `If you dig a hole, you see layers. At the top is the topsoil: dark, full of humus and roots, the best layer for plants. Below it lies the subsoil: lighter, with less humus, but full of minerals washed down. Then comes weathered rock, and finally the solid bedrock from which soil formed over a long time.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="0" y="40" width="400" height="60" fill="#6b4a2b" stroke="#333" stroke-width="2"/>
<rect x="0" y="100" width="400" height="60" fill="#b98a5a" stroke="#333" stroke-width="2"/>
<rect x="0" y="160" width="400" height="55" fill="#ddcdb0" stroke="#333" stroke-width="2"/>
<rect x="0" y="215" width="400" height="80" fill="#a3a9b0" stroke="#333" stroke-width="2"/>
<polygon points="40,190 60,180 80,195 55,205" fill="#bcb3a0" stroke="#333" stroke-width="1.5"/>
<polygon points="260,185 285,175 305,192 275,204" fill="#bcb3a0" stroke="#333" stroke-width="1.5"/>
<rect x="0" y="25" width="400" height="15" fill="#9fd68f" stroke="#333" stroke-width="2"/>
<path d="M120 40 V90 M120 70 L100 95 M120 70 L140 95 M120 85 L112 105" stroke="#e8d9b8" stroke-width="3" fill="none"/>
<path d="M290 70 q15 -15 30 0 t30 0" fill="none" stroke="#f08a8a" stroke-width="6" stroke-linecap="round"/>
<path d="M0 255 L120 240 L250 262 L400 245" stroke="#333" stroke-width="1.5" fill="none"/>`,
          [
            [`top`, 200, 70, [`Bogrond`, `Topsoil`], [`Donker laag vol humus, wortels en lewe. Die beste laag vir plante.`, `Dark layer full of humus, roots and life. The best layer for plants.`]],
            [`sub`, 200, 130, [`Ondergrond`, `Subsoil`], [`Ligter laag met minder humus, maar met minerale wat afgewas het.`, `Lighter layer with less humus, but with minerals that washed down.`]],
            [`weathered`, 200, 190, [`Verweerde rots`, `Weathered rock`], [`Klipbrokke wat stadig tot grond afbreek.`, `Chunks of stone that are slowly breaking down into soil.`]],
            [`bed`, 200, 258, [`Vasterots`, `Bedrock`], [`Die vaste rots waaruit die grond gevorm het.`, `The solid rock from which the soil formed.`]],
            [`roots`, 120, 65, [`Wortels`, `Roots`], [`Wortels hou die grond vas en haal water en voedingstowwe op.`, `Roots hold the soil in place and take up water and nutrients.`]],
            [`worm`, 320, 66, [`Erdwurm`, `Earthworm`], [`Meng die grond en maak gangetjies vir lug en water.`, `Mixes the soil and makes tunnels for air and water.`]],
          ],
        ),
      ),
      pg(
        [`Soorte grond`, `Types of soil`],
        [
          `Sandgrond het groot korrels: water loop vinnig deur, maar dit hou min water en voedingstowwe vas (soos in die Kalahari). Kleigrond het baie klein deeltjies: dit hou water vas, maar dreineer stadig en word taai en hard. Leemgrond is 'n mengsel van sand, klei en humus en is die beste vir boerdery. Op die Hoëveld kleur yster die grond rooi.`,
          `Sandy soil has large grains: water runs through quickly, but it holds little water and few nutrients (as in the Kalahari). Clay soil has very tiny particles: it holds water, but drains slowly and gets sticky and hard. Loam is a mixture of sand, clay and humus and is best for farming. On the Highveld, iron makes the soil red.`,
        ],
        `desert`,
        [`Jy kan grond toets met 'n glasfles: skud dit met water en laat staan. Sand sak eerste, dan slik, en klei laaste.`, `You can test soil with a jar: shake it with water and let it stand. Sand settles first, then silt, and clay last.`],
      ),
      pg(
        [`Hoekom grond saak maak`, `Why soil matters`],
        [
          `Byna al ons kos groei in grond. Grond hou ook reënwater vas en suiwer dit, en dit is die huis van miljoene organismes. Weinig gronde is so dik soos jy dink: bogrond is dikwels net 'n paar sentimeter tot 'n halwe meter dik. As dit weggewas word, kan jy nie maklik nuwe maak nie.`,
          `Almost all our food grows in soil. Soil also holds rainwater and cleans it, and is the home of millions of organisms. Few soils are as deep as you think: topsoil is often only a few centimetres to half a metre thick. If it washes away, you cannot easily make new soil.`,
        ],
        `herb`,
      ),
      pg(
        [`Erosie`, `Erosion`],
        [
          `Erosie is wanneer wind of water grond wegdra. Plantegroei beskerm grond met sy wortels en blare. Oorbeweiding (te veel diere op 'n stuk veld) en ploeg teen 'n helling laat grond kaal en dit spoel weg. In die Oos-Kaap het groot dongas (diep slote) ontstaan. Oplossings: ploeg langs die kontoere, bou terrasse, plant gras en bome, en laat veld rus.`,
          `Erosion is when wind or water carries soil away. Plant cover protects soil with its roots and leaves. Overgrazing (too many animals on a piece of veld) and ploughing down a slope leave the soil bare, and it washes away. In the Eastern Cape, huge dongas (deep gullies) have formed. Solutions: plough along the contours, build terraces, plant grass and trees, and let the veld rest.`,
        ],
        `water-wave`,
      ),
    ],
    asks: [
      k(1, [`Hoe heet die donker boonste laag grond waar plante groei?`, `What is the dark top layer of soil where plants grow called?`], [`Bogrond`, `Topsoil`], [[`Ondergrond`, `Subsoil`], [`Vasterots`, `Bedrock`], [`Verweerde rots`, `Weathered rock`]], [`Bogrond bevat die meeste humus en wortels.`, `Topsoil contains the most humus and roots.`]),
      k(1, [`Wat is humus?`, `What is humus?`], [`Dooie, verrottende plante en diere in die grond`, `Dead, rotting plants and animals in the soil`], [[`Fyn sand`, `Fine sand`], [`'n Soort klei`, `A kind of clay`], [`Water in die grond`, `Water in the soil`]], [`Humus maak grond donker en vrugbaar.`, `Humus makes soil dark and fertile.`]),
      k(1, [`Watter grond laat water die vinnigste deurloop?`, `Which soil lets water run through the fastest?`], [`Sandgrond`, `Sandy soil`], [[`Kleigrond`, `Clay soil`], [`Leemgrond`, `Loam`], [`Dit is almal dieselfde`, `They are all the same`]], [`Groot korrels het groot gapings.`, `Large grains have large gaps.`]),
      k(1, [`Wat is 'n donga?`, `What is a donga?`], [`'n Diep slootjie wat deur water in die grond gevreet is`, `A deep gully cut into the ground by water`], [[`'n Soort grondlaag`, `A kind of soil layer`], [`'n Dam vir vee`, `A dam for cattle`], [`'n Wurm in die grond`, `A worm in the soil`]], [`Dongas is 'n teken van erge erosie.`, `Dongas are a sign of severe erosion.`]),
      k(2, [`Waaruit bestaan grond?`, `What is soil made of?`], [`Verweerde rots, humus, water, lug en lewende dinge`, `Weathered rock, humus, water, air and living things`], [[`Net klein klippies`, `Only tiny stones`], [`Net humus`, `Only humus`], [`Sand en lawa`, `Sand and lava`]], [`Dit is 'n mengsel van baie dinge.`, `It is a mixture of many things.`]),
      k(2, [`Hoekom is bogrond die beste vir plante?`, `Why is topsoil best for plants?`], [`Dit het humus en voedingstowwe.`, `It has humus and nutrients.`], [[`Dit is baie hard.`, `It is very hard.`], [`Dit het geen water nie.`, `It has no water.`], [`Dit is die koudste laag.`, `It is the coldest layer.`]], [`Plante het voedingstowwe en wortelruimte nodig.`, `Plants need nutrients and room for roots.`]),
      k(2, [`Hoekom hou kleigrond water vas?`, `Why does clay soil hold water?`], [`Die deeltjies is baie klein en lê dig teen mekaar.`, `The particles are very tiny and lie close together.`], [[`Dit is gemaak van water.`, `It is made of water.`], [`Dit het groot gate.`, `It has big holes.`], [`Dit is warm.`, `It is warm.`]], [`Klein gaatjies laat water stadig beweeg.`, `Tiny gaps let water move slowly.`]),
      k(2, [`Watter grond is die beste vir boerdery?`, `Which soil is best for farming?`], [`Leemgrond`, `Loam`], [[`Suiwer sand`, `Pure sand`], [`Suiwer klei`, `Pure clay`], [`Vasterots`, `Bedrock`]], [`Leem het sand, klei en humus saam.`, `Loam has sand, clay and humus together.`]),
      k(2, [`Wat is erosie?`, `What is erosion?`], [`Wind of water wat grond wegdra`, `Wind or water carrying soil away`], [[`Grond wat vorm`, `Soil forming`], [`Plante wat groei`, `Plants growing`], [`Reën wat stop`, `Rain stopping`]], [`Erosie verwyder die belangrike bogrond.`, `Erosion removes the valuable topsoil.`]),
      k(2, [`Hoe lank neem dit ongeveer om 1 cm grond te vorm?`, `About how long does it take to form 1 cm of soil?`], [`Honderde tot duisende jare`, `Hundreds to thousands of years`], [[`Een dag`, `One day`], [`Een week`, `One week`], [`Een jaar`, `One year`]], [`Grondvorming is baie stadig.`, `Soil formation is very slow.`]),
      k(3, [`Hoekom veroorsaak oorbeweiding erosie?`, `Why does overgrazing cause erosion?`], [`Die gras word opgeëet en kaal grond word deur reën of wind weggedra.`, `The grass is eaten and bare soil is carried away by rain or wind.`], [[`Diere se kos maak grond sout.`, `Animals' food makes soil salty.`], [`Diere se mis spoel dit weg.`, `Animals' dung washes it away.`], [`Gras groei dan te vinnig.`, `Grass then grows too fast.`]], [`Wortels en blare beskerm grond.`, `Roots and leaves protect soil.`]),
      k(3, [`Wat beteken om langs die kontoere te ploeg?`, `What does ploughing along the contours mean?`], [`Ploeg dwars oor die helling, nie op en af nie, om water te vertraag.`, `Plough across the slope, not up and down, to slow the water.`], [[`Ploeg reguit teen die helling af.`, `Plough straight down the slope.`], [`Ploeg slegs in die reën.`, `Plough only in the rain.`], [`Ploeg so diep as moontlik.`, `Plough as deep as possible.`]], [`Ploegvore wat dwars lê, keer die water.`, `Furrows across the slope hold back the water.`]),
      k(3, [`Hoekom is die ondergrond ligter as die bogrond?`, `Why is the subsoil lighter than the topsoil?`], [`Dit het minder humus.`, `It has less humus.`], [[`Dit het meer humus.`, `It has more humus.`], [`Dit het meer wortels.`, `It has more roots.`], [`Die son bleik dit.`, `The Sun bleaches it.`]], [`Humus maak grond donker.`, `Humus makes soil dark.`]),
      k(3, [`Wat doen erdwurms vir die grond?`, `What do earthworms do for the soil?`], [`Hulle meng dit en maak gangetjies vir lug en water.`, `They mix it and make tunnels for air and water.`], [[`Hulle maak dit hard.`, `They make it hard.`], [`Hulle maak rots.`, `They make rock.`], [`Hulle suig water uit.`, `They suck out the water.`]], [`Gangetjies help wortels asemhaal en water insypel.`, `Tunnels help roots breathe and water soak in.`]),
      k(3, [`Na 'n groot reënbui loop 'n modderige rivier uit 'n boer se land. Wat het gebeur?`, `After a heavy storm a muddy river flows from a farmer's field. What happened?`], [`Bogrond is deur erosie weggespoel.`, `Topsoil has been washed away by erosion.`], [[`Die grond het meer vrugbaar geword.`, `The soil has become more fertile.`], [`Nuwe grond het gevorm.`, `New soil has formed.`], [`Die reën was te soet.`, `The rain was too fresh.`]], [`Die modder in die water is die bogrond.`, `The mud in the water is the topsoil.`]),
      k(3, [`Jy gooi 100 ml water op drie grondmonsters: A dreineer in 5 sekondes, B in 60 sekondes, C in 20. Watter een is waarskynlik klei?`, `You pour 100 ml of water on three soil samples: A drains in 5 seconds, B in 60 seconds, C in 20. Which is most likely clay?`], [`B`, `B`], [[`A`, `A`], [`C`, `C`], [`Almal is klei`, `All are clay`]], [`Klei dreineer die stadigste.`, `Clay drains the slowest.`]),
      k(4, [`Aanvaar dat 1 cm bogrond 500 jaar neem om te vorm. Hoe lank sal dit neem om 10 cm te vervang?`, `Suppose 1 cm of topsoil takes 500 years to form. How long to replace 10 cm?`], [`5 000 jaar`, `5 000 years`], [[`50 jaar`, `50 years`], [`500 jaar`, `500 years`], [`50 000 jaar`, `50 000 years`]], [`10 × 500 = 5 000.`, `10 × 500 = 5 000.`]),
      k(4, [`Boer A het 90 % grasbedekking en verloor 1 ton grond per hektaar; boer B het 10 % en verloor 20 ton. Wat wys dit?`, `Farmer A has 90 % grass cover and lost 1 tonne of soil per hectare; farmer B has 10 % and lost 20 tonnes. What does this show?`], [`Meer plantbedekking beteken minder erosie.`, `More plant cover means less erosion.`], [[`Gras veroorsaak erosie.`, `Grass causes erosion.`], [`Plantbedekking maak geen verskil nie.`, `Plant cover makes no difference.`], [`Meer erosie beteken meer gras.`, `More erosion means more grass.`]], [`Plantwortels en blare beskerm die grond.`, `Plant roots and leaves protect the soil.`]),
      k(4, [`'n Boer ploeg jare lank teen 'n helling af. Wat gebeur waarskynlik met sy oesopbrengs?`, `A farmer ploughs down a slope for years. What is likely to happen to his harvest?`], [`Dit sal afneem omdat bogrond weggespoel word.`, `It will decrease because topsoil is washed away.`], [[`Dit sal toeneem omdat die grond dieper word.`, `It will increase because the soil gets deeper.`], [`Dit bly dieselfde.`, `It stays the same.`], [`Die grond word minder sanderig.`, `The soil becomes less sandy.`]], [`Bogrond het die meeste voedingstowwe.`, `Topsoil has most of the nutrients.`]),
      k(4, [`'n Tuin in sanderige Kaapse grond droog te vinnig uit. Wat help die beste?`, `A garden in sandy Cape soil dries out too fast. What helps most?`], [`Kompos (humus) byvoeg om water vas te hou`, `Adding compost (humus) to hold water`], [[`Meer sand byvoeg`, `Adding more sand`], [`Al die plante verwyder`, `Removing all the plants`], [`Die grond omkeer sodat dit ontbloot word`, `Turning the soil over to expose it`]], [`Humus hou water en voedingstowwe vas.`, `Humus holds water and nutrients.`]),
      k(4, [`Hoekom help bome op 'n helling om erosie te verminder?`, `Why do trees on a slope help reduce erosion?`], [`Wortels hou die grond vas en blare vertraag die reën.`, `Roots hold the soil and leaves slow the rain.`], [[`Bome maak die grond sagter.`, `Trees make the soil softer.`], [`Bome trek reën weg.`, `Trees draw the rain away.`], [`Bome maak die grond warmer.`, `Trees make the soil warmer.`]], [`Beskerming van bo (blare) en van onder (wortels).`, `Protection from above (leaves) and below (roots).`]),
      k(5, [`Hoekom is winderosie erger in droë gebiede met min plante?`, `Why is wind erosion worse in dry areas with few plants?`], [`Droë, kaal grond is los en geen wortels hou dit vas nie.`, `Dry, bare soil is loose and no roots hold it.`], [[`Droë grond is swaarder.`, `Dry soil is heavier.`], [`Wind waai net in droë gebiede.`, `Wind blows only in dry areas.`], [`Plante verwyder alle wind.`, `Plants remove all wind.`]], [`Sonder bedekking en vog kan wind die grond optel.`, `Without cover and moisture, wind can lift the soil.`]),
      k(5, [`Hoekom word grond soms 'n nie-hernieubare hulpbron genoem?`, `Why is soil sometimes called a non-renewable resource?`], [`Dit word baie vinniger weggespoel as wat dit vorm.`, `It can be washed away much faster than it forms.`], [[`Dit kan nooit weggespoel word nie.`, `It can never be washed away.`], [`Dit groei elke jaar terug.`, `It grows back every year.`], [`Dit is net in Suid-Afrika skaars.`, `It is rare only in South Africa.`]], [`Wat in 'n storm verlore gaan, neem eeue om te vervang.`, `What is lost in one storm takes centuries to replace.`]),
      k(5, [`Boer P ploeg teen die helling af en laat die land kaal in die winter. Boer Q ploeg langs kontoere en plant 'n dekgewas. Watter verloor minder bogrond in 'n stortbui, en hoekom?`, `Farmer P ploughs down the slope and leaves the field bare in winter. Farmer Q ploughs along contours and plants a cover crop. Which loses less topsoil in a storm, and why?`], [`Q: die vore vertraag die water en die dekgewas se wortels hou die grond vas.`, `Q: the furrows slow the water and the cover crop's roots hold the soil.`], [[`P: reguit vore laat water stadiger loop.`, `P: straight furrows make water run slower.`], [`Albei verloor ewe veel.`, `Both lose the same.`], [`P: kaal grond is stewiger.`, `P: bare soil is firmer.`]], [`Bedekking en kontoere is albei beskerming teen erosie.`, `Cover and contours both protect against erosion.`]),
    ],
  },
  {
    id: 'earth-water',
    title: B(`Die watersiklus`, `The water cycle`),
    blurb: B(`Dieselfde water, om en om en om.`, `The same water, round and round and round.`),
    pic: 'droplet',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Water oral`, `Water everywhere`],
        [
          `Ongeveer 71 % van die Aarde se oppervlak is bedek met water. Byna al die water (ongeveer 97 %) is sout seewater. Slegs ongeveer 3 % is varswater, en meeste daarvan is bevrore in ys by die pole en op berge. Die water op Aarde is al miljoene jare dieselfde; dieselfde druppels het al deur dinosourusse gedrink.`,
          `About 71 % of the Earth's surface is covered with water. Almost all of it (about 97 %) is salty seawater. Only about 3 % is fresh water, and most of that is frozen as ice at the poles and on mountains. The water on Earth has been the same for millions of years; the same drops have already been drunk by dinosaurs.`,
        ],
        `water-wave`,
      ),
      pg(
        [`Verdamping`, `Evaporation`],
        [
          `Die son verhit die see, riviere en grond. Warm water verander in waterdamp, 'n onsigbare gas in die lug. Dit heet verdamping. Plante gee ook water deur hul blare af, wat transpirasie heet. Die son is die energie wat die hele siklus aandryf.`,
          `The Sun warms the sea, rivers and ground. Warm water turns into water vapour, an invisible gas in the air. This is called evaporation. Plants also give off water through their leaves, which is called transpiration. The Sun is the energy that drives the whole cycle.`,
        ],
        `sun`,
        [`Net die water verdamp. Die sout bly agter in die see, daarom is reën varswater.`, `Only the water evaporates. The salt stays behind in the sea, which is why rain is fresh water.`],
      ),
      pg(
        [`Kondensasie en neerslag`, `Condensation and precipitation`],
        [
          `Waterdamp styg op waar dit koeler is. Die damp koel af en word klein druppeltjies: kondensasie. Baie druppeltjies saam is 'n wolk. Wanneer druppels groot en swaar genoeg word, val hulle as neerslag: reën, sneeu, hael of ys-reën. Lug wat teen berge opgestoot word, koel af en laat dikwels baie reën val.`,
          `Water vapour rises to where it is cooler. The vapour cools and becomes tiny droplets: condensation. Many droplets together form a cloud. When the droplets become big and heavy enough, they fall as precipitation: rain, snow, hail or sleet. Air pushed up against mountains cools and often drops lots of rain.`,
        ],
        `cloud-with-rain`,
      ),
      pg(
        [`Die hele siklus`, `The whole cycle`],
        [
          `Reën wat op die land val, vloei in riviere (afloop), trek in die grond in en word grondwater, of word deur plante opgeneem. Uiteindelik kom dit weer by die see en verdamp dit weer. Dit is die watersiklus: verdamping, kondensasie, neerslag en versameling.`,
          `Rain that falls on land flows into rivers (run-off), soaks into the ground and becomes groundwater, or is taken up by plants. Eventually it reaches the sea again and evaporates again. This is the water cycle: evaporation, condensation, precipitation and collection.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="0" y="230" width="165" height="70" fill="#9fd0f0" stroke="#333" stroke-width="2"/>
<polygon points="160,300 160,230 230,230 300,130 350,130 400,190 400,300" fill="#bfe0a8" stroke="#333" stroke-width="2"/>
<path d="M320 150 Q300 220 250 235 Q200 245 165 250" fill="none" stroke="#4aa3e0" stroke-width="5"/>
<circle cx="45" cy="45" r="22" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<ellipse cx="225" cy="62" rx="40" ry="20" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="260" cy="52" rx="32" ry="20" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="245" cy="70" rx="42" ry="16" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M255 92 L248 118 M275 92 L268 118 M295 92 L288 118" stroke="#2a7fc1" stroke-width="3"/>
<path d="M80 215 V150" stroke="#333" stroke-width="4"/><polygon points="80,138 72,153 88,153" fill="#333"/>
<path d="M125 215 V150" stroke="#333" stroke-width="4"/><polygon points="125,138 117,153 133,153" fill="#333"/>`,
          [
            [`sun`, 45, 45, [`Son`, `Sun`], [`Die energie wat die watersiklus aandryf.`, `The energy that drives the water cycle.`]],
            [`evap`, 80, 185, [`Verdamping`, `Evaporation`], [`Warm water verander in waterdamp en styg op.`, `Warm water turns into water vapour and rises.`]],
            [`cloud`, 232, 62, [`Wolk (kondensasie)`, `Cloud (condensation)`], [`Waterdamp koel af en word klein druppeltjies.`, `Water vapour cools and becomes tiny droplets.`]],
            [`rain`, 272, 108, [`Neerslag`, `Precipitation`], [`Reën, sneeu of hael val uit die wolke.`, `Rain, snow or hail falls from the clouds.`]],
            [`mountain`, 335, 170, [`Land en berg`, `Land and mountain`], [`Reën val op die land en kry afloop of trek in die grond in.`, `Rain falls on the land and runs off or soaks into the ground.`]],
            [`river`, 230, 238, [`Rivier (afloop)`, `River (run-off)`], [`Water vloei terug see toe.`, `Water flows back to the sea.`]],
            [`sea`, 80, 268, [`See`, `Sea`], [`Waar die meeste water is. Die siklus begin weer.`, `Where most of the water is. The cycle begins again.`]],
          ],
        ),
      ),
      pg(
        [`Water in Suid-Afrika`, `Water in South Africa`],
        [
          `Suid-Afrika is 'n droë land: ons kry gemiddeld ongeveer 450 mm reën per jaar, die wêreld gemiddeld ongeveer 860 mm. Tussen 2015 en 2018 het 'n droogte Kaapstad se damme amper leeg gemaak en 'n "Dag Nul" het gedreig. Ons moet water bespaar: draai krane toe, herwin water en maak lekkasies reg.`,
          `South Africa is a dry country: we get on average about 450 mm of rain a year, the world average being about 860 mm. Between 2015 and 2018 a drought nearly emptied Cape Town's dams and "Day Zero" threatened. We must save water: close taps, reuse water and fix leaks.`,
        ],
        `umbrella`,
      ),
    ],
    asks: [
      k(1, [`Hoe heet dit wanneer water in waterdamp verander?`, `What is it called when water turns into water vapour?`], [`Verdamping`, `Evaporation`], [[`Kondensasie`, `Condensation`], [`Neerslag`, `Precipitation`], [`Afloop`, `Run-off`]], [`Die son verhit water sodat dit damp word.`, `The Sun heats water so that it becomes vapour.`]),
      k(1, [`Hoe heet dit wanneer waterdamp koud word en druppeltjies vorm?`, `What is it called when water vapour cools and forms droplets?`], [`Kondensasie`, `Condensation`], [[`Verdamping`, `Evaporation`], [`Transpirasie`, `Transpiration`], [`Vries`, `Freezing`]], [`Koeler lug laat die damp na druppels verander.`, `Cooler air makes the vapour change into droplets.`]),
      k(1, [`Hoe heet reën, sneeu en hael saam?`, `What are rain, snow and hail called together?`], [`Neerslag`, `Precipitation`], [[`Kondensasie`, `Condensation`], [`Verdamping`, `Evaporation`], [`Wolke`, `Clouds`]], [`Neerslag is alle water wat uit wolke val.`, `Precipitation is all water that falls from clouds.`]),
      k(1, [`Wat dryf die watersiklus aan?`, `What drives the water cycle?`], [`Die son`, `The Sun`], [[`Die maan`, `The Moon`], [`Die wind alleen`, `The wind alone`], [`Aardbewings`, `Earthquakes`]], [`Die son se hitte laat water verdamp.`, `The Sun's heat makes water evaporate.`]),
      k(2, [`Wat is waterdamp?`, `What is water vapour?`], [`Water as 'n onsigbare gas`, `Water as an invisible gas`], [[`Klein druppeltjies wat jy kan sien`, `Tiny droplets that you can see`], [`Ys in die lug`, `Ice in the air`], [`Rook`, `Smoke`]], [`Wat jy bo 'n kookketel sien, is reeds druppeltjies, nie die damp self nie.`, `What you see above a kettle is already droplets, not the vapour itself.`]),
      k(2, [`Waaruit bestaan wolke?`, `What are clouds made of?`], [`Klein druppeltjies water (of yskristalle)`, `Tiny droplets of water (or ice crystals)`], [[`Rook`, `Smoke`], [`Waterdamp, onsigbaar`, `Invisible water vapour`], [`Stof`, `Dust`]], [`Die druppeltjies is so klein dat hulle in die lug dryf.`, `The droplets are so small that they float in the air.`]),
      k(2, [`Waar is die meeste van die Aarde se water?`, `Where is most of the Earth's water?`], [`In die oseane`, `In the oceans`], [[`In riviere`, `In rivers`], [`In wolke`, `In clouds`], [`In die grond`, `In the ground`]], [`Ongeveer 97 % is seewater.`, `About 97 % is seawater.`]),
      k(2, [`Wat is transpirasie?`, `What is transpiration?`], [`Plante gee water deur hul blare as damp af.`, `Plants give off water as vapour through their leaves.`], [[`Water wat in grond insypel`, `Water soaking into the ground`], [`Water wat in 'n wolk vries`, `Water freezing in a cloud`], [`Water wat in riviere vloei`, `Water flowing in rivers`]], [`Plante dra by tot die water in die lug.`, `Plants add to the water in the air.`]),
      k(2, [`Wanneer val water uit 'n wolk?`, `When does water fall from a cloud?`], [`Wanneer die druppels groot en swaar genoeg is`, `When the droplets are big and heavy enough`], [[`Wanneer die wolk warm word`, `When the cloud warms up`], [`Wanneer dit nag word`, `When night falls`], [`Wanneer die wind ophou`, `When the wind stops`]], [`Swaar druppels kan nie meer in die lug dryf nie.`, `Heavy drops can no longer float in the air.`]),
      k(2, [`Wat gebeur met reën wat op land val?`, `What happens to rain that falls on land?`], [`Dit vloei weg, trek in die grond in of word deur plante opgeneem.`, `It runs off, soaks into the ground or is taken up by plants.`], [[`Dit verdwyn uit die siklus.`, `It disappears from the cycle.`], [`Dit word dadelik 'n wolk.`, `It immediately becomes a cloud.`], [`Dit word sout.`, `It becomes salty.`]], [`Dit gaan uiteindelik terug see toe.`, `It eventually returns to the sea.`]),
      k(3, [`Hoekom kondenseer waterdamp hoog bo in die lug?`, `Why does water vapour condense high up in the air?`], [`Dit is koeler daar.`, `It is cooler up there.`], [[`Dit is warmer daar.`, `It is warmer up there.`], [`Daar is geen lug nie.`, `There is no air.`], [`Daar is soutwater.`, `There is salt water.`]], [`Koue lug kan minder waterdamp hou.`, `Cold air can hold less water vapour.`]),
      k(3, [`Hoekom word dit 'n siklus genoem?`, `Why is it called a cycle?`], [`Dieselfde water beweeg aanhoudend en kom weer by dieselfde plek.`, `The same water keeps moving and arrives back at the same place.`], [[`Dit gebeur net een keer.`, `It happens only once.`], [`Dit is nuwe water elke dag.`, `It is new water every day.`], [`Dit stop in die winter.`, `It stops in winter.`]], [`Water word nie gebruik nie, maar hergebruik.`, `Water is not used up but reused.`]),
      k(3, [`Hoekom droog nat wasgoed vinniger op 'n warm, winderige dag?`, `Why does wet washing dry faster on a warm, windy day?`], [`Daar is meer verdamping.`, `There is more evaporation.`], [[`Daar is meer kondensasie.`, `There is more condensation.`], [`Water word swaarder.`, `Water gets heavier.`], [`Die wind voeg water by.`, `The wind adds water.`]], [`Hitte en wind neem die waterdamp vinnig weg.`, `Heat and wind carry the vapour away quickly.`]),
      k(3, [`Wat het die Kaapstad-droogte van 2015–2018 veroorsaak?`, `What caused the Cape Town drought of 2015–2018?`], [`Jare van te min reën, terwyl die bevolking gegroei het`, `Years of too little rain while the population grew`], [[`Die see het opgedroog.`, `The sea dried up.`], [`Die watersiklus het gestop.`, `The water cycle stopped.`], [`Te veel sneeu op Tafelberg`, `Too much snow on Table Mountain`]], [`Die damme het nie genoeg gevul nie.`, `The dams did not fill enough.`]),
      k(3, [`Waar is die meeste varswater op Aarde?`, `Where is most of the Earth's fresh water?`], [`Bevrore in ys en gletsers`, `Frozen in ice and glaciers`], [[`In riviere`, `In rivers`], [`In mere`, `In lakes`], [`In wolke`, `In clouds`]], [`Slegs 'n baie klein deel is vloeibaar en maklik bereikbaar.`, `Only a very small part is liquid and easy to reach.`]),
      k(3, [`Wat is grondwater?`, `What is groundwater?`], [`Water wat in die grond en rots ingesypel het`, `Water that has soaked into the soil and rock`], [[`Water in wolke`, `Water in clouds`], [`Water in die see`, `Water in the sea`], [`Water in 'n dam bo-op`, `Water in a dam on top`]], [`Boorgate haal dit uit die grond.`, `Boreholes pump it out of the ground.`]),
      k(4, [`As die Aarde 1 000 liter water gehad het, ongeveer hoeveel liter sou varswater wees (3 %)?`, `If the Earth had 1 000 litres of water, about how many litres would be fresh (3 %)?`], [`Omtrent 30 liter`, `About 30 litres`], [[`Omtrent 3 liter`, `About 3 litres`], [`Omtrent 300 liter`, `About 300 litres`], [`Omtrent 970 liter`, `About 970 litres`]], [`3 % van 1 000 = 30.`, `3 % of 1 000 = 30.`]),
      k(4, [`'n Koue glas koeldrank buite 'n warm dag het druppels aan die buitekant. Waar kom die water vandaan?`, `A cold glass of cooldrink on a warm day has droplets on the outside. Where does the water come from?`], [`Waterdamp in die lug het teen die koue glas gekondenseer.`, `Water vapour in the air condensed on the cold glass.`], [[`Dit lek deur die glas.`, `It leaks through the glass.`], [`Dit sweet uit die glas.`, `It sweats out of the glass.`], [`Dit verdamp uit die koeldrank.`, `It evaporates from the drink.`]], [`Koue oppervlakke laat damp kondenseer.`, `Cold surfaces make vapour condense.`]),
      k(4, [`'n Plastieksak word oor 'n takkie met blare vasgebind. Ná 'n sonskyndag is daar druppels in die sak. Waar kom dit vandaan?`, `A plastic bag is tied over a leafy twig. After a sunny day there are droplets in the bag. Where do they come from?`], [`Uit transpirasie deur die blare`, `From transpiration through the leaves`], [[`Uit die sak self`, `From the bag itself`], [`Uit die lug as reën`, `From the air as rain`], [`Uit die takkie se wortels`, `From the twig's roots`]], [`Die blare gee waterdamp af wat teen die sak kondenseer.`, `The leaves give off vapour that condenses on the bag.`]),
      k(4, [`Suid-Afrika kry 450 mm reën per jaar, die wêreldgemiddeld is 860 mm. Hoeveel van die wêreldgemiddeld is dit omtrent?`, `South Africa gets 450 mm of rain a year, the world average is 860 mm. About how much of the world average is that?`], [`Ongeveer die helfte`, `About half`], [[`Ongeveer 'n kwart`, `About a quarter`], [`Ongeveer dubbeld`, `About double`], [`Ongeveer dieselfde`, `About the same`]], [`450 is omtrent die helfte van 860.`, `450 is about half of 860.`]),
      k(4, [`'n Meer se vlak daal, hoewel niemand water neem nie en geen rivier uitvloei nie. Wat is die waarskynlike rede?`, `A lake's level falls although nobody takes water and no river flows out. What is the likely reason?`], [`Verdamping deur die son`, `Evaporation by the Sun`], [[`Kondensasie`, `Condensation`], [`Die meer groei`, `The lake is growing`], [`Neerslag`, `Precipitation`]], [`Water verdamp en gaan na die lug.`, `Water evaporates and goes into the air.`]),
      k(5, [`'n Plas verdwyn op 'n warm dag. Wat het met die water gebeur?`, `A puddle disappears on a hot day. What happened to the water?`], [`Dit het verdamp en sal êrens weer as reën kan val.`, `It evaporated and may fall again as rain somewhere.`], [[`Dit is vir altyd uit die Aarde weg.`, `It is gone from the Earth for ever.`], [`Dit het in die grond verdwyn en nooit teruggekom.`, `It sank into the ground and never returned.`], [`Dit het in sout verander.`, `It turned into salt.`]], [`Water verlaat nie die siklus nie.`, `Water does not leave the cycle.`]),
      k(5, [`Hoekom is reën varswater al kom die water uit die sout see?`, `Why is rain fresh water although the water comes from the salty sea?`], [`Slegs water verdamp; die sout bly agter.`, `Only water evaporates; the salt stays behind.`], [[`Die son filtreer die sout uit.`, `The Sun filters out the salt.`], [`Wolke maak water soet.`, `Clouds make water sweet.`], [`Reën kom nie uit die see nie.`, `Rain does not come from the sea.`]], [`Sout verdamp nie saam met die water nie.`, `Salt does not evaporate with the water.`]),
      k(5, [`Waarom reën dit dikwels meer teen berge?`, `Why does it often rain more on mountains?`], [`Lug word opgestoot, koel af en waterdamp kondenseer.`, `Air is pushed up, cools and the vapour condenses.`], [[`Berge skep self water.`, `Mountains make water themselves.`], [`Berge is nader aan die see.`, `Mountains are closer to the sea.`], [`Lug sak by berge en word warmer.`, `Air sinks at mountains and gets warmer.`]], [`Opstygende lug word koeler, wat wolke en reën gee.`, `Rising air gets cooler, which gives clouds and rain.`]),
    ],
  },
];
