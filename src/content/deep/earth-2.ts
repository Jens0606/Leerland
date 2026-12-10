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
  {
    id: 'earth-atmosphere',
    title: B(`Weer en die atmosfeer`, `Weather and the atmosphere`),
    blurb: B(`Die lugkombers om die Aarde, en wat die wind laat waai.`, `The blanket of air around the Earth, and what makes the wind blow.`),
    pic: 'wind-face',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Die lugkombers`, `The blanket of air`],
        [
          `Die atmosfeer is die laag gasse rondom die Aarde. Ongeveer 78 % is stikstof, 21 % suurstof en ongeveer 1 % ander gasse soos argon en 'n bietjie koolstofdioksied. Dit gee ons lug om te asemhaal, hou die Aarde warm, beskerm ons teen skadelike strale van die son en brand meeste meteore op voor hulle die grond tref.`,
          `The atmosphere is the layer of gases around the Earth. About 78 % is nitrogen, 21 % oxygen and about 1 % other gases such as argon and a little carbon dioxide. It gives us air to breathe, keeps the Earth warm, protects us from harmful rays from the Sun and burns up most meteors before they hit the ground.`,
        ],
        `globe-showing-europe-africa`,
      ),
      pg(
        [`Die lae van die atmosfeer`, `The layers of the atmosphere`],
        [
          `Die atmosfeer het lae. Die troposfeer (tot ongeveer 12 km) is waar ons woon en waar al ons weer gebeur; dit word koeler hoe hoër jy gaan, ongeveer 6 °C per kilometer. Dan kom die stratosfeer (tot 50 km) met die osoonlaag wat skadelike UV-strale uit die son absorbeer. Die mesosfeer (tot 85 km) is waar meteore brand. In die termosfeer (tot ongeveer 600 km) wentel die Internasionale Ruimtestasie en sien ons die noorderlig.`,
          `The atmosphere has layers. The troposphere (up to about 12 km) is where we live and where all our weather happens; it gets cooler the higher you go, about 6 °C per kilometre. Then comes the stratosphere (to 50 km) with the ozone layer, which absorbs harmful UV rays from the Sun. The mesosphere (to 85 km) is where meteors burn. In the thermosphere (to about 600 km) the International Space Station orbits and we see the aurora.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="0" y="220" width="400" height="80" fill="#cfe8fb" stroke="#333" stroke-width="2"/>
<rect x="0" y="150" width="400" height="70" fill="#a8cdf2" stroke="#333" stroke-width="2"/>
<rect x="0" y="90" width="400" height="60" fill="#86aee6" stroke="#333" stroke-width="2"/>
<rect x="0" y="25" width="400" height="65" fill="#6b8fd0" stroke="#333" stroke-width="2"/>
<rect x="0" y="0" width="400" height="25" fill="#4a69b0" stroke="#333" stroke-width="2"/>
<rect x="0" y="170" width="400" height="30" fill="#b8e6b8" fill-opacity="0.7"/>
<polygon points="20,300 80,235 140,300" fill="#a39b8b" stroke="#333" stroke-width="2"/>
<ellipse cx="270" cy="262" rx="40" ry="14" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="295" cy="256" rx="24" ry="12" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M300 100 L340 125" stroke="#ffd54a" stroke-width="3"/><circle cx="302" cy="101" r="4" fill="#ffd54a" stroke="#333" stroke-width="1.5"/>
<rect x="100" y="52" width="26" height="10" fill="#d9d9d9" stroke="#333" stroke-width="2"/><rect x="90" y="54" width="10" height="6" fill="#5aa0e0" stroke="#333" stroke-width="1.5"/><rect x="126" y="54" width="10" height="6" fill="#5aa0e0" stroke="#333" stroke-width="1.5"/>`,
          [
            [`tropo`, 200, 262, [`Troposfeer`, `Troposphere`], [`Die onderste laag (tot ongeveer 12 km). Hier is die wolke, wind en reën. Dit word koeler hoe hoër jy gaan.`, `The lowest layer (up to about 12 km). Here are the clouds, wind and rain. It gets cooler the higher you go.`]],
            [`strato`, 90, 195, [`Stratosfeer`, `Stratosphere`], [`Tot ongeveer 50 km. Baie droë, stil lug.`, `Up to about 50 km. Very dry, calm air.`]],
            [`ozone`, 330, 185, [`Osoonlaag`, `Ozone layer`], [`Absorbeer skadelike UV-strale van die son.`, `Absorbs harmful UV rays from the Sun.`]],
            [`meso`, 200, 128, [`Mesosfeer`, `Mesosphere`], [`Tot ongeveer 85 km. Meteore brand hier op as "verskietende sterre".`, `Up to about 85 km. Meteors burn up here as "shooting stars".`]],
            [`thermo`, 230, 58, [`Termosfeer`, `Thermosphere`], [`Tot ongeveer 600 km. Satelliete en die ruimtestasie wentel hier.`, `Up to about 600 km. Satellites and the space station orbit here.`]],
            [`exo`, 200, 12, [`Eksosfeer`, `Exosphere`], [`Die buitenste rand waar die atmosfeer in die ruimte oorgaan.`, `The outer edge where the atmosphere fades into space.`]],
          ],
        ),
      ),
      pg(
        [`Lugdruk`, `Air pressure`],
        [
          `Lug het gewig. Die lugdruk is die gewig van die lug bokant jou wat teen jou druk. Op seevlak is dit ongeveer 1 013 hektopascal (hPa). Hoe hoër jy klim, hoe minder lug is daar bo jou, dus is die druk laer en die lug ylerm. 'n Barometer meet lugdruk. Hoëdruk (H): lug sak, gewoonlik mooi weer. Laedruk (L): lug styg, koel af en wolke en reën vorm.`,
          `Air has weight. Air pressure is the weight of the air above you pressing down. At sea level it is about 1 013 hectopascals (hPa). The higher you climb, the less air there is above you, so the pressure is lower and the air thinner. A barometer measures air pressure. High pressure (H): air sinks, usually fine weather. Low pressure (L): air rises, cools, and clouds and rain form.`,
        ],
        `thermometer`,
        [`Op die top van Mount Everest is die lugdruk ongeveer 'n derde van die druk op seevlak.`, `At the top of Mount Everest the air pressure is about one third of that at sea level.`],
      ),
      pg(
        [`Wind`, `Wind`],
        [
          `Wind is lug wat beweeg, van hoë na lae druk. Dit begin omdat die son die Aarde ongelyk verhit. Warm lug styg (laedruk) en koeler lug stroom in om dit te vervang. Soggens waai 'n seebries gewoonlik van die see na die land (die land warm vinniger op); snags waai 'n landbries van die land na die see. Die rigting van die wind is waar hy vandaan kom: 'n weswind waai uit die weste.`,
          `Wind is air that moves, from high to low pressure. It starts because the Sun heats the Earth unevenly. Warm air rises (low pressure) and cooler air flows in to replace it. During the day a sea breeze usually blows from the sea to the land (the land warms up faster); at night a land breeze blows from the land to the sea. A wind's direction is where it comes from: a westerly blows from the west.`,
        ],
        `leaf-fluttering-in-wind`,
      ),
      pg(
        [`Lugmassas en fronte`, `Air masses and fronts`],
        [
          `'n Lugmassa is 'n groot hoop lug met dieselfde temperatuur en vogtigheid. Waar koue en warm lugmassas ontmoet, is 'n front. By 'n koue front stoot koue lug soos 'n wig onder die warm lug: dit gee wolke, buie of donderstorms, en daarna koeler, helderder weer. Koue fronte bring winterreën na die Kaap. By 'n warm front gly warm lug stadig oor koue lug: dit gee wydverspreide wolke en lang, saggies reën.`,
          `An air mass is a large body of air with the same temperature and moisture. Where cold and warm air masses meet, there is a front. At a cold front cold air pushes under the warm air like a wedge: it gives clouds, showers or thunderstorms, followed by cooler, clearer weather. Cold fronts bring winter rain to the Cape. At a warm front warm air slides slowly over cold air: it gives widespread cloud and long, gentle rain.`,
        ],
        `cloud-with-rain`,
        undefined,
        dg(
          `<polygon points="20,60 380,60 380,250 200,250 130,170 20,170" fill="#fbd9ab" stroke="#333" stroke-width="2"/>
<polygon points="20,250 20,170 130,170 200,250" fill="#a9cdf0" stroke="#333" stroke-width="2"/>
<ellipse cx="150" cy="130" rx="38" ry="26" fill="#f4f4f4" stroke="#333" stroke-width="2"/>
<ellipse cx="185" cy="115" rx="34" ry="24" fill="#f4f4f4" stroke="#333" stroke-width="2"/>
<ellipse cx="165" cy="100" rx="36" ry="22" fill="#f4f4f4" stroke="#333" stroke-width="2"/>
<path d="M200 150 L195 190 M218 150 L213 200 M236 150 L231 205" stroke="#2a7fc1" stroke-width="3"/>
<path d="M40 215 H100" stroke="#333" stroke-width="4"/><polygon points="112,215 98,207 98,223" fill="#333"/>
<path d="M300 215 V160" stroke="#333" stroke-width="4"/><polygon points="300,148 292,162 308,162" fill="#333"/>`,
          [
            [`cold`, 70, 235, [`Koue lug`, `Cold air`], [`Swaar koue lug beweeg vorentoe en stoot soos 'n wig onder die warm lug in.`, `Heavy cold air moves forward and pushes under the warm air like a wedge.`]],
            [`warm`, 310, 105, [`Warm lug`, `Warm air`], [`Ligter warm lug word opgestoot en koel af.`, `Lighter warm air is pushed up and cools.`]],
            [`front`, 165, 210, [`Koue front`, `Cold front`], [`Die grens waar koue lug warm lug ontmoet.`, `The boundary where cold air meets warm air.`]],
            [`cloud`, 165, 108, [`Buiwolke`, `Storm cloud`], [`Opgestoote warm lug kondenseer tot hoë wolke.`, `Lifted warm air condenses into tall clouds.`]],
            [`rain`, 215, 175, [`Buie`, `Showers`], [`Reën of donderstorms val by die front.`, `Rain or thunderstorms fall at the front.`]],
          ],
        ),
      ),
    ],
    asks: [
      k(1, [`Watter gas is die meeste in die lug?`, `Which gas makes up most of the air?`], [`Stikstof`, `Nitrogen`], [[`Suurstof`, `Oxygen`], [`Koolstofdioksied`, `Carbon dioxide`], [`Waterstof`, `Hydrogen`]], [`Ongeveer 78 % is stikstof; suurstof is 21 %.`, `About 78 % is nitrogen; oxygen is 21 %.`]),
      k(1, [`In watter laag gebeur ons weer?`, `In which layer does our weather happen?`], [`Die troposfeer`, `The troposphere`], [[`Die stratosfeer`, `The stratosphere`], [`Die mesosfeer`, `The mesosphere`], [`Die termosfeer`, `The thermosphere`]], [`Dit is die onderste laag met wolke en wind.`, `It is the lowest layer with clouds and wind.`]),
      k(1, [`Wat meet 'n barometer?`, `What does a barometer measure?`], [`Lugdruk`, `Air pressure`], [[`Windspoed`, `Wind speed`], [`Temperatuur`, `Temperature`], [`Reënval`, `Rainfall`]], [`Barometers wys die gewig van die lug.`, `Barometers show the weight of the air.`]),
      k(1, [`Wat is wind?`, `What is wind?`], [`Lug wat beweeg`, `Moving air`], [[`Lug wat stilstaan`, `Air standing still`], [`Warm water`, `Warm water`], [`Wolke wat hardloop`, `Clouds running`]], [`Wind is lug wat van hoë na lae druk beweeg.`, `Wind is air moving from high to low pressure.`]),
      k(2, [`Wat doen die osoonlaag?`, `What does the ozone layer do?`], [`Dit absorbeer skadelike UV-strale van die son.`, `It absorbs harmful UV rays from the Sun.`], [[`Dit maak reën.`, `It makes rain.`], [`Dit hou die Aarde koud.`, `It keeps the Earth cold.`], [`Dit verbrand meteore.`, `It burns up meteors.`]], [`Osoon in die stratosfeer beskerm ons vel en oë.`, `Ozone in the stratosphere protects our skin and eyes.`]),
      k(2, [`Wat gebeur met lugdruk as jy hoër klim?`, `What happens to air pressure as you climb higher?`], [`Dit word laer.`, `It gets lower.`], [[`Dit word hoër.`, `It gets higher.`], [`Dit bly dieselfde.`, `It stays the same.`], [`Dit verdwyn dadelik.`, `It disappears at once.`]], [`Daar is minder lug bokant jou.`, `There is less air above you.`]),
      k(2, [`Watter weer bring hoëdruk gewoonlik?`, `What weather does high pressure usually bring?`], [`Mooi, helder weer`, `Fine, clear weather`], [[`Donderstorms`, `Thunderstorms`], [`Sneeu`, `Snow`], [`Orkane`, `Hurricanes`]], [`Dalende lug maak dat wolke oplos.`, `Sinking air makes clouds dissolve.`]),
      k(2, [`Wat laat die wind waai?`, `What makes the wind blow?`], [`Verskille in lugdruk weens ongelyke verhitting`, `Differences in air pressure due to uneven heating`], [[`Die maan se kleur`, `The Moon's colour`], [`Die Aarde wat stilstaan`, `The Earth standing still`], [`Reën wat val`, `Rain falling`]], [`Lug beweeg van hoë na lae druk.`, `Air moves from high to low pressure.`]),
      k(2, [`Hoe waai 'n seebries gedurende die dag?`, `How does a sea breeze blow during the day?`], [`Van die see na die land`, `From the sea to the land`], [[`Van die land na die see`, `From the land to the sea`], [`Op en af`, `Up and down`], [`Daar is nie wind nie`, `There is no wind`]], [`Die land is warmer, lug styg daar en koeler seelug vervang dit.`, `The land is warmer, air rises there and cooler sea air replaces it.`]),
      k(2, [`'n Weswind waai...`, `A westerly wind blows...`], [`Uit die weste`, `From the west`], [[`Na die weste`, `Towards the west`], [`Na die ooste`, `Towards the east`], [`Uit die ooste`, `From the east`]], [`Windrigting is waar die wind vandaan kom.`, `Wind direction is where the wind comes from.`]),
      k(3, [`Hoekom het bergklimmers op Everest suurstof nodig?`, `Why do climbers on Everest need oxygen?`], [`Die lugdruk is laag, so elke asemteug bevat minder suurstof.`, `The air pressure is low, so each breath contains less oxygen.`], [[`Daar is geen lug nie.`, `There is no air.`], [`Suurstof verdwyn in die koue.`, `Oxygen disappears in the cold.`], [`Die lug is te swaar.`, `The air is too heavy.`]], [`Ylerm lug het minder suurstof per liter.`, `Thin air has less oxygen per litre.`]),
      k(3, [`Hoekom vind byna alle weer in die troposfeer plaas?`, `Why does almost all weather happen in the troposphere?`], [`Dit bevat byna al die waterdamp en wolke.`, `It contains almost all the water vapour and clouds.`], [[`Dit is die warmste laag.`, `It is the warmest layer.`], [`Dit het geen wind nie.`, `It has no wind.`], [`Dit is die dikste laag.`, `It is the thickest layer.`]], [`Bo die troposfeer is die lug baie droog.`, `Above the troposphere the air is very dry.`]),
      k(3, [`Hoekom is dit koeler op Drakensberg se pieke as by die see?`, `Why is it cooler on the Drakensberg peaks than at the sea?`], [`In die troposfeer word lug koeler hoe hoër jy gaan.`, `In the troposphere the air gets cooler the higher you go.`], [[`Berge is nader aan die son en dus kouer.`, `Mountains are closer to the Sun and so colder.`], [`Daar is geen lug op berge nie.`, `There is no air on mountains.`], [`Sneeu maak die lug koud.`, `Snow makes the air cold.`]], [`Ongeveer 6 °C per kilometer.`, `About 6 °C per kilometre.`]),
      k(3, [`Wat bring 'n koue front gewoonlik?`, `What does a cold front usually bring?`], [`Buie of donderstorms, dan koeler weer`, `Showers or thunderstorms, then cooler weather`], [[`Vyf dae saggies reën`, `Five days of gentle rain`], [`Warmer en droër weer`, `Warmer and drier weather`], [`Net helder lug`, `Only clear skies`]], [`Die koue lug stoot die warm lug skerp op.`, `The cold air pushes the warm air sharply up.`]),
      k(3, [`Hoekom bring laedruk dikwels wolke en reën?`, `Why does low pressure often bring clouds and rain?`], [`Lug styg, koel af en waterdamp kondenseer.`, `Air rises, cools and the water vapour condenses.`], [[`Lug sak en word warm.`, `Air sinks and warms.`], [`Daar is geen waterdamp nie.`, `There is no water vapour.`], [`Laedruk is koud.`, `Low pressure is cold.`]], [`Opstygende lug is die sleutel tot wolkvorming.`, `Rising air is the key to cloud formation.`]),
      k(3, [`Snags is die land koeler as die see. Hoe waai die bries?`, `At night the land is cooler than the sea. How does the breeze blow?`], [`Van die land na die see`, `From the land to the sea`], [[`Van die see na die land`, `From the sea to the land`], [`Reguit op`, `Straight up`], [`Daar is geen bries nie`, `There is no breeze`]], [`Warm lug styg oor die see; koeler landlug vloei in.`, `Warm air rises over the sea; cooler land air flows in.`]),
      k(4, [`Die lug by seevlak is 25 °C en koel 6 °C per kilometer af. Ongeveer hoe warm is dit 2 km hoër?`, `The air at sea level is 25 °C and cools 6 °C per kilometre. About how warm is it 2 km higher?`], [`13 °C`, `13 °C`], [[`19 °C`, `19 °C`], [`37 °C`, `37 °C`], [`1 °C`, `1 °C`]], [`25 − 2 × 6 = 13.`, `25 − 2 × 6 = 13.`]),
      k(4, [`Stasie A het 1 025 hPa en stasie B 995 hPa. Watter stasie het waarskynlik mooi weer en waarheen waai die wind?`, `Station A has 1 025 hPa and station B 995 hPa. Which station probably has fine weather and which way does the wind blow?`], [`A; die wind waai van A na B`, `A; the wind blows from A to B`], [[`B; die wind waai van A na B`, `B; the wind blows from A to B`], [`A; die wind waai van B na A`, `A; the wind blows from B to A`], [`B; die wind waai van B na A`, `B; the wind blows from B to A`]], [`Hoë druk (A) gee mooi weer; wind gaan van hoog na laag.`, `High pressure (A) gives fine weather; wind goes from high to low.`]),
      k(4, [`Ná 'n koue front verbygaan, wat gebeur gewoonlik met die temperatuur?`, `After a cold front has passed, what usually happens to the temperature?`], [`Dit daal.`, `It drops.`], [[`Dit styg skerp.`, `It rises sharply.`], [`Dit bly dieselfde.`, `It stays the same.`], [`Dit swaai heen en weer.`, `It swings back and forth.`]], [`Koue lug het die warm lug vervang.`, `Cold air has replaced the warm air.`]),
      k(4, [`Watter front bring lank, saggies reën uit wydverspreide wolke?`, `Which front brings long, gentle rain from widespread cloud?`], [`'n Warm front`, `A warm front`], [[`'n Koue front`, `A cold front`], [`Albei ewe veel`, `Both equally`], [`Geen front nie`, `Neither front`]], [`Warm lug gly stadig oor koue lug.`, `Warm air slides slowly over cold air.`]),
      k(4, [`Die Internasionale Ruimtestasie wentel op ongeveer 400 km. In watter laag is dit?`, `The International Space Station orbits at about 400 km. In which layer is it?`], [`Die termosfeer`, `The thermosphere`], [[`Die stratosfeer`, `The stratosphere`], [`Die troposfeer`, `The troposphere`], [`Die mesosfeer`, `The mesosphere`]], [`Die termosfeer strek tot ongeveer 600 km.`, `The thermosphere reaches up to about 600 km.`]),
      k(5, [`'n Verseëlde pakkie skyfies word van die kus na Lesotho se hoë berge gery en swel op. Hoekom?`, `A sealed packet of chips is driven from the coast to the high mountains of Lesotho and puffs up. Why?`], [`Die lugdruk buite is laer, so die lug binne sit uit.`, `The air pressure outside is lower, so the air inside expands.`], [[`Die skyfies maak gas in die koue.`, `The chips make gas in the cold.`], [`Die lug buite is swaarder.`, `The air outside is heavier.`], [`Die berge trek die lug in.`, `The mountains pull the air in.`]], [`Die lug binne druk teen die swakker lug buite.`, `The air inside pushes against the weaker air outside.`]),
      k(5, [`Hoekom waai 'n seebries bedags?`, `Why does a sea breeze blow by day?`], [`Die land warm vinniger op, warm lug styg en koeler seelug vloei in.`, `The land warms faster, warm air rises and cooler sea air flows in.`], [[`Die see warm vinniger op as die land.`, `The sea warms faster than the land.`], [`Die maan trek die lug.`, `The Moon pulls the air.`], [`Die land trek water aan.`, `The land attracts water.`]], [`Verskil in verhitting skep verskil in druk.`, `Differences in heating create differences in pressure.`]),
      k(5, [`Meteore brand in die mesosfeer op, maar satelliete in die termosfeer bly heel. Wat is die waarskynlikste rede?`, `Meteors burn up in the mesosphere, but satellites in the thermosphere stay intact. What is the most likely reason?`], [`Die lug in die mesosfeer is dig genoeg vir wrywing, in die termosfeer is dit uiters ylerm.`, `The air in the mesosphere is dense enough for friction, but in the thermosphere it is extremely thin.`], [[`Satelliete is van goud.`, `Satellites are made of gold.`], [`Die mesosfeer is die warmste laag.`, `The mesosphere is the hottest layer.`], [`Meteore is warmer as satelliete.`, `Meteors are hotter than satellites.`]], [`Wrywing met lug maak meteore warm; ylerm lug gee byna geen wrywing.`, `Friction with air heats meteors; very thin air gives almost no friction.`]),
    ],
  },
  {
    id: 'earth-clouds',
    title: B(`Wolke, reën, donder en weerlig`, `Clouds, rain, thunder and lightning`),
    blurb: B(`Hoekom flits dit eers en dan bons dit?`, `Why does it flash first and bang afterwards?`),
    pic: 'cloud-with-lightning',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Soorte wolke`, `Kinds of clouds`],
        [
          `Wolke word volgens vorm en hoogte benoem. Cirrus is dun, hoog en vesagtig en bestaan uit yskristalle. Kumulus is wit en bol soos watte en bring gewoonlik mooi weer. Stratus is 'n plat, grys laag wat motreën gee. Kumulonimbus is 'n reuse hoë storm wolk met 'n plat bo-kant (aambeeld) wat donderstorms bring. "Nimbus" beteken reën-draend.`,
          `Clouds are named by their shape and height. Cirrus is thin, high and wispy and made of ice crystals. Cumulus is white and puffy like cotton wool and usually brings fine weather. Stratus is a flat, grey layer that gives drizzle. Cumulonimbus is a giant tall storm cloud with a flat top (an anvil) that brings thunderstorms. "Nimbus" means rain-bearing.`,
        ],
        `cloud`,
        undefined,
        dg(
          `<rect x="0" y="0" width="400" height="270" fill="#e8f4ff"/>
<rect x="0" y="270" width="400" height="30" fill="#bfe0a8" stroke="#333" stroke-width="2"/>
<path d="M30 50 q30 -20 70 -5 t80 -5" fill="none" stroke="#333" stroke-width="3"/>
<path d="M60 68 q30 -15 60 -3 t70 -3" fill="none" stroke="#333" stroke-width="3"/>
<ellipse cx="90" cy="155" rx="32" ry="20" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="125" cy="140" rx="30" ry="22" fill="#fff" stroke="#333" stroke-width="2"/>
<ellipse cx="155" cy="157" rx="30" ry="18" fill="#fff" stroke="#333" stroke-width="2"/>
<rect x="40" y="205" width="190" height="20" rx="10" fill="#d0d4da" stroke="#333" stroke-width="2"/>
<rect x="90" y="232" width="170" height="20" rx="10" fill="#c3c8d0" stroke="#333" stroke-width="2"/>
<polygon points="300,262 295,140 305,100 345,100 355,140 350,262" fill="#d6d6de" stroke="#333" stroke-width="2"/>
<ellipse cx="325" cy="95" rx="58" ry="14" fill="#e8e8ee" stroke="#333" stroke-width="2"/>`,
          [
            [`cirrus`, 110, 48, [`Cirrus`, `Cirrus`], [`Hoog, dun en vesagtig, van yskristalle gemaak.`, `High, thin and wispy, made of ice crystals.`]],
            [`cumulus`, 125, 145, [`Kumulus`, `Cumulus`], [`Wit en bol soos watte; gewoonlik mooi weer.`, `White and puffy like cotton wool; usually fine weather.`]],
            [`stratus`, 135, 215, [`Stratus`, `Stratus`], [`Plat, grys lae wat motreën kan gee.`, `Flat, grey layers that can give drizzle.`]],
            [`cb`, 325, 170, [`Kumulonimbus`, `Cumulonimbus`], [`Reuse storm wolk met 'n aambeeld bo-op; bring donderstorms.`, `Giant storm cloud with an anvil on top; brings thunderstorms.`]],
          ],
        ),
      ),
      pg(
        [`Hoe reën vorm`, `How rain forms`],
        [
          `Wolkdruppeltjies is baie klein. Hulle bots teen mekaar en saamsmelt tot groter druppels, of yskristalle in koue wolke groei en smelt as hulle val. Wanneer die druppels te swaar is om te dryf, val hulle as reën. Reënval word met 'n reënmeter in millimeter gemeet: 1 mm reën op 1 m² is 1 liter water. Hael vorm in sterk storms waar ysbolletjies op en af gestoot word en laag vir laag groter groei.`,
          `Cloud droplets are very tiny. They collide and merge into bigger drops, or ice crystals in cold clouds grow and melt as they fall. When the drops are too heavy to float, they fall as rain. Rainfall is measured in millimetres with a rain gauge: 1 mm of rain on 1 m² is 1 litre of water. Hail forms in strong storms where ice pellets are tossed up and down and grow layer by layer.`,
        ],
        `cloud-with-rain`,
      ),
      pg(
        [`Donderstorms`, `Thunderstorms`],
        [
          `Op warm somersdae in Gauteng en op die Hoëveld styg vogtige lug vinnig op en vorm kumulonimbuswolke. Binne die wolk wrywe ysdeeltjies teen mekaar en elektriese lading skei: positief bo, negatief onder. Weerlig is 'n reuse-vonk wat die lading ontlaai. Dit kan ongeveer 30 000 °C bereik, omtrent vyf keer warmer as die son se oppervlak.`,
          `On hot summer days in Gauteng and on the Highveld, moist air rises fast and forms cumulonimbus clouds. Inside the cloud, ice particles rub against each other and electric charge separates: positive on top, negative below. Lightning is a giant spark that discharges the charge. It can reach about 30 000 °C, about five times hotter than the Sun's surface.`,
        ],
        undefined,
        [`Suid-Afrika se Hoëveld het van die meeste weerlig ter wêreld.`, `South Africa's Highveld has some of the most lightning in the world.`],
        dg(
          `<rect x="0" y="270" width="400" height="30" fill="#bfe0a8" stroke="#333" stroke-width="2"/>
<polygon points="150,135 150,70 250,70 250,135" fill="#b8bcc6" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="58" rx="100" ry="16" fill="#c9ccd4" stroke="#333" stroke-width="2"/>
<ellipse cx="200" cy="138" rx="60" ry="14" fill="#9fa3ae" stroke="#333" stroke-width="2"/>
<path d="M165 150 L160 235 M185 150 L180 245 M205 150 L200 240" stroke="#2a7fc1" stroke-width="3"/>
<polygon points="250,140 232,190 248,190 236,268 276,180 258,180 270,140" fill="#ffd54a" stroke="#333" stroke-width="2"/>
<path d="M115 250 V170" stroke="#333" stroke-width="4"/><polygon points="115,158 107,172 123,172" fill="#333"/>`,
          [
            [`anvil`, 200, 58, [`Aambeeld`, `Anvil`], [`Die plat bokant van die storm wolk, waar die wolk teen 'n hoë laag stop.`, `The flat top of the storm cloud, where the cloud spreads out against a high layer.`]],
            [`body`, 200, 105, [`Kumulonimbus`, `Cumulonimbus`], [`Tot ongeveer 12 km hoog. Ysdeeltjies wrywe en bou elektriese lading op.`, `Up to about 12 km tall. Ice particles rub and build up electric charge.`]],
            [`up`, 115, 205, [`Opdraand van warm, vogtige lug`, `Updraft of warm, moist air`], [`Warm lug styg vinnig op en voed die storm.`, `Warm air rises fast and feeds the storm.`]],
            [`rain`, 183, 200, [`Reën`, `Rain`], [`Swaar druppels (en soms hael) val onder die wolk.`, `Heavy drops (and sometimes hail) fall under the cloud.`]],
            [`bolt`, 254, 190, [`Weerlig`, `Lightning`], [`'n Groot elektriese vonk tussen wolk en grond.`, `A giant electric spark between cloud and ground.`]],
          ],
        ),
      ),
      pg(
        [`Donder en die afstand`, `Thunder and distance`],
        [
          `Weerlig verhit die lug skielik tot baie warm. Die lug brei ontploffend uit en dit maak die geluid wat ons donder noem. Lig beweeg baie vinniger as geluid, daarom sien ons eers die weerlig en hoor later die donder. Klank doen ongeveer 3 sekondes per kilometer. Tel die sekondes tussen die flits en die klap en deel deur 3: dit is die afstand in kilometer.`,
          `Lightning heats the air suddenly to a very high temperature. The air expands explosively and this makes the sound we call thunder. Light travels much faster than sound, so we see the lightning first and hear the thunder later. Sound takes about 3 seconds per kilometre. Count the seconds between the flash and the bang and divide by 3: that is the distance in kilometres.`,
        ],
        `cloud-with-lightning`,
      ),
      pg(
        [`Veilig in 'n storm`, `Safe in a storm`],
        [
          `Gaan binne 'n gebou of 'n motor met 'n metaaldak: die metaal lei die stroom om jou. Bly weg van oop veld, water, heinings en alleenstaande bome; weerlig slaan graag die hoogste voorwerp. Moenie 'n vaste telefoon of toestel wat ingeprop is gebruik nie. Wag 30 minute ná die laaste donder. 'n Weerligafleier op 'n gebou lei die weerlig veilig na die grond.`,
          `Go inside a building or a car with a metal roof: the metal carries the current around you. Stay away from open fields, water, fences and lone trees; lightning likes to strike the tallest object. Do not use a landline phone or an appliance that is plugged in. Wait 30 minutes after the last thunder. A lightning conductor on a building leads the lightning safely to the ground.`,
        ],
        `house`,
      ),
    ],
    asks: [
      k(1, [`Watter wolk is groot, hoog en bring donderstorms?`, `Which cloud is big, tall and brings thunderstorms?`], [`Kumulonimbus`, `Cumulonimbus`], [[`Cirrus`, `Cirrus`], [`Stratus`, `Stratus`], [`Kumulus`, `Cumulus`]], [`Dit het 'n aambeeld bo-op.`, `It has an anvil on top.`]),
      k(1, [`Watter wolk is wit en bol soos watte?`, `Which cloud is white and puffy like cotton wool?`], [`Kumulus`, `Cumulus`], [[`Stratus`, `Stratus`], [`Cirrus`, `Cirrus`], [`Kumulonimbus`, `Cumulonimbus`]], [`Kumulus beteken "hoop".`, `Cumulus means "heap".`]),
      k(1, [`Wat is donder?`, `What is thunder?`], [`Die geluid wat deur weerlig gemaak word`, `The sound made by lightning`], [[`Die ligflits self`, `The flash of light itself`], [`Wolke wat bots`, `Clouds colliding`], [`Reën wat val`, `Rain falling`]], [`Die verhitte lug brei ontploffend uit.`, `The heated air expands explosively.`]),
      k(1, [`Wat neem ons eerste waar, weerlig of donder?`, `What do we notice first, lightning or thunder?`], [`Weerlig`, `Lightning`], [[`Donder`, `Thunder`], [`Albei gelyktydig`, `Both at the same time`], [`Dit hang van die wind af`, `It depends on the wind`]], [`Lig beweeg baie vinniger as geluid.`, `Light travels much faster than sound.`]),
      k(2, [`Waaruit bestaan cirruswolke?`, `What are cirrus clouds made of?`], [`Yskristalle`, `Ice crystals`], [[`Rook`, `Smoke`], [`Stof`, `Dust`], [`Warm water`, `Warm water`]], [`Dit is baie hoog waar dit baie koud is.`, `They are very high where it is very cold.`]),
      k(2, [`Hoe lyk stratuswolke en watter weer gee dit?`, `What do stratus clouds look like and what weather do they give?`], [`Plat, grys lae; motreën`, `Flat, grey layers; drizzle`], [[`Hoë wit vesels; hael`, `High white wisps; hail`], [`Bol en wit; mooi weer`, `Puffy and white; fine weather`], [`Reuse torings; weerlig`, `Giant towers; lightning`]], [`Stratus beteken "laag" en dit is dikwels tot grondhoogte.`, `Stratus means "layer" and is often low in the sky.`]),
      k(2, [`Wat is weerlig?`, `What is lightning?`], [`'n Reuse elektriese vonk`, `A giant electric spark`], [[`'n Vuurbal uit die ruimte`, `A fireball from space`], [`Wolke wat brand`, `Clouds on fire`], [`Sonlig deur gate in wolke`, `Sunlight through holes in clouds`]], [`Dit ontlaai elektriese lading in die storm wolk.`, `It discharges the electric charge in the storm cloud.`]),
      k(2, [`Jy tel 6 sekondes tussen weerlig en donder. Hoe ver is die storm omtrent?`, `You count 6 seconds between lightning and thunder. About how far away is the storm?`], [`2 km`, `2 km`], [[`6 km`, `6 km`], [`18 km`, `18 km`], [`200 m`, `200 m`]], [`6 ÷ 3 = 2.`, `6 ÷ 3 = 2.`]),
      k(2, [`Waar is dit die veiligste tydens 'n donderstorm?`, `Where is it safest during a thunderstorm?`], [`In 'n gebou`, `In a building`], [[`Onder 'n alleenstaande boom`, `Under a lone tree`], [`In oop veld`, `In an open field`], [`In 'n swembad`, `In a swimming pool`]], [`'n Gebou beskerm teen direkte treffers.`, `A building protects against direct strikes.`]),
      k(2, [`Waarmee meet ons reënval?`, `What do we measure rainfall with?`], [`'n Reënmeter in millimeter`, `A rain gauge in millimetres`], [[`'n Barometer in hektopascal`, `A barometer in hectopascals`], [`'n Termometer in grade`, `A thermometer in degrees`], [`'n Windmeter in km/h`, `An anemometer in km/h`]], [`1 mm reën is 1 liter per vierkante meter.`, `1 mm of rain is 1 litre per square metre.`]),
      k(3, [`Waarom hoor ons die donder na ons die weerlig sien?`, `Why do we hear the thunder after we see the lightning?`], [`Lig beweeg baie vinniger as geluid.`, `Light travels much faster than sound.`], [[`Donder gebeur later as weerlig.`, `Thunder happens later than lightning.`], [`Die wolke versteek die donder.`, `The clouds hide the thunder.`], [`Ons ore is stadiger as ons oë.`, `Our ears are slower than our eyes.`]], [`Weerlig en donder gebeur gelyktydig, maar die geluid is stadiger.`, `Lightning and thunder happen at the same time, but the sound is slower.`]),
      k(3, [`Wat veroorsaak donder?`, `What causes thunder?`], [`Die lug word deur weerlig skielik verhit en brei ontploffend uit.`, `The air is suddenly heated by lightning and expands explosively.`], [[`Wolke wat teen mekaar skuur.`, `Clouds rubbing together.`], [`Reën wat teen die grond slaan.`, `Rain hitting the ground.`], [`Die wind in die wolke.`, `The wind in the clouds.`]], [`Die skielike uitbreiding stuur 'n drukgolf wat as klank gehoor word.`, `The sudden expansion sends a pressure wave that we hear as sound.`]),
      k(3, [`Hoekom is donderstorms so algemeen op somermiddae op die Hoëveld?`, `Why are thunderstorms so common on summer afternoons on the Highveld?`], [`Warm, vogtige lug styg vinnig op en vorm kumulonimbuswolke.`, `Warm, moist air rises fast and forms cumulonimbus clouds.`], [[`Daar is meer berge as elders.`, `There are more mountains than elsewhere.`], [`Die see is naby.`, `The sea is close.`], [`Die wind is altyd van die ooste.`, `The wind always blows from the east.`]], [`Sterk opdraande lug is nodig vir storms.`, `Strong updrafts are needed for storms.`]),
      k(3, [`Hoe vorm hael?`, `How does hail form?`], [`Ysbolletjies word in 'n storm op en af gestoot en groei laag vir laag.`, `Ice pellets are tossed up and down in a storm and grow layer by layer.`], [[`Reën vries net op die grond.`, `Rain freezes only on the ground.`], [`Sneeu smelt en vries weer onder die wolk.`, `Snow melts and refreezes under the cloud.`], [`Wolke bestaan uit hael.`, `Clouds are made of hail.`]], [`Sterk opdraandes hou die ysbolle in die wolk.`, `Strong updrafts keep the ice balls in the cloud.`]),
      k(3, [`Hoe groei wolkdruppeltjies tot reëndruppels?`, `How do cloud droplets grow into raindrops?`], [`Hulle bots en saamsmelt tot groter druppels.`, `They collide and merge into larger drops.`], [[`Hulle suig sout uit die lug.`, `They absorb salt from the air.`], [`Hulle word warm en brei uit.`, `They get warm and expand.`], [`Die son trek hulle groter.`, `The Sun stretches them.`]], [`Wanneer hulle swaar genoeg is, val hulle.`, `When they are heavy enough, they fall.`]),
      k(3, [`Wat beteken "nimbus" in wolknaam?`, `What does "nimbus" mean in a cloud name?`], [`Reën-draend`, `Rain-bearing`], [[`Baie hoog`, `Very high`], [`Dun en vesagtig`, `Thin and wispy`], [`Wit`, `White`]], [`Nimbus is Latyn vir reënwolk.`, `Nimbus is Latin for rain cloud.`]),
      k(4, [`Jy sien 'n flits en hoor die donder 9 sekondes later. Hoe ver is die weerlig?`, `You see a flash and hear thunder 9 seconds later. How far away is the lightning?`], [`3 km`, `3 km`], [[`9 km`, `9 km`], [`27 km`, `27 km`], [`300 m`, `300 m`]], [`9 ÷ 3 = 3.`, `9 ÷ 3 = 3.`]),
      k(4, [`Eers is die gaping tussen flits en klap 3 sekondes, dan 9, dan 15. Wat gebeur met die storm?`, `First the gap between flash and bang is 3 seconds, then 9, then 15. What is the storm doing?`], [`Dit beweeg weg.`, `It is moving away.`], [[`Dit beweeg nader.`, `It is moving closer.`], [`Dit bly op dieselfde plek.`, `It stays in the same place.`], [`Dit het opgehou.`, `It has stopped.`]], [`Groter gaping beteken groter afstand.`, `A bigger gap means a greater distance.`]),
      k(4, [`20 mm reën val op 'n dak van 25 m². Hoeveel liter water is dit?`, `20 mm of rain falls on a roof of 25 m². How many litres of water is that?`], [`500 liter`, `500 litres`], [[`45 liter`, `45 litres`], [`5 liter`, `5 litres`], [`5 000 liter`, `5 000 litres`]], [`1 mm op 1 m² is 1 liter; 20 × 25 = 500.`, `1 mm on 1 m² is 1 litre; 20 × 25 = 500.`]),
      k(4, [`Hoë, vesagtige cirruswolke verdik en word lae, grys lae. Wat volg waarskynlik?`, `High, wispy cirrus clouds thicken and lower into grey layers. What is likely to follow?`], [`Reën of motreën`, `Rain or drizzle`], [[`Helder, droë weer`, `Clear, dry weather`], [`'n Hittegolf`, `A heat wave`], [`Sneeu in Durban`, `Snow in Durban`]], [`Verdikkende wolke dui dikwels op 'n naderende front.`, `Thickening clouds often point to an approaching front.`]),
      k(4, [`Weerlig is ongeveer 30 000 °C en die son se oppervlak 5 500 °C. Hoeveel keer warmer is die weerlig omtrent?`, `Lightning is about 30 000 °C and the Sun's surface 5 500 °C. About how many times hotter is lightning?`], [`Omtrent 5 keer`, `About 5 times`], [[`Omtrent 2 keer`, `About 2 times`], [`Omtrent 50 keer`, `About 50 times`], [`Omtrent dieselfde`, `About the same`]], [`30 000 ÷ 5 500 is ongeveer 5,5.`, `30 000 ÷ 5 500 is about 5.5.`]),
      k(5, [`Hoekom is 'n motor met 'n metaaldak veilig in 'n storm?`, `Why is a car with a metal roof safe in a storm?`], [`Die metaal lei die stroom om die mense binne.`, `The metal carries the current around the people inside.`], [[`Die rubberbande isoleer die motor van die grond.`, `The rubber tyres insulate the car from the ground.`], [`Weerlig slaan nooit motors nie.`, `Lightning never strikes cars.`], [`Die glas hou die weerlig uit.`, `The glass keeps the lightning out.`]], [`Die stroom volg die metaal na die grond.`, `The current follows the metal to the ground.`]),
      k(5, [`Hoekom slaan weerlig dikwels 'n hoë alleenstaande boom?`, `Why does lightning often strike a tall lone tree?`], [`Dit is die hoogste voorwerp en bied 'n korter pad vir die vonk.`, `It is the tallest object and gives a shorter path for the spark.`], [[`Bome trek weerlig deur hul groen kleur.`, `Trees attract lightning through their green colour.`], [`Weerlig kies altyd die oudste boom.`, `Lightning always picks the oldest tree.`], [`Bome is warmer as die grond.`, `Trees are warmer than the ground.`]], [`Daarom skuil jy nie onder 'n alleenstaande boom nie.`, `That is why you do not shelter under a lone tree.`]),
      k(5, [`As geluid twee keer so vinnig beweeg het, hoe lank sou die gaping wees vir 'n storm 3 km weg, as dit nou 9 sekondes is?`, `If sound travelled twice as fast, how long would the gap be for a storm 3 km away, when it is 9 seconds now?`], [`4,5 sekondes`, `4.5 seconds`], [[`18 sekondes`, `18 seconds`], [`9 sekondes`, `9 seconds`], [`1,5 sekondes`, `1.5 seconds`]], [`Dubbeld so vinnig beteken die helfte van die tyd: 9 ÷ 2 = 4,5.`, `Twice as fast means half the time: 9 ÷ 2 = 4.5.`]),
    ],
  },
  {
    id: 'earth-forecast',
    title: B(`Weer lees: instrumente, kaarte en Suid-Afrika`, `Reading the weather: instruments, maps and South Africa`),
    blurb: B(`Word jou eie weerman en voorspel die môre.`, `Become your own weather forecaster and predict tomorrow.`),
    pic: 'sun-behind-rain-cloud',
    ages: ['9-11'],
    pages: [
      pg(
        [`Weerinstrumente`, `Weather instruments`],
        [
          `Weerkundiges meet die weer met instrumente. 'n Termometer meet temperatuur (°C) en word in die skadu in 'n wit Stevenson-skerm gehou. 'n Reënmeter meet reën in mm. 'n Barometer meet lugdruk (hPa). 'n Anemometer (bekertjies wat draai) meet windspoed, en 'n windwyser of windsak wys die windrigting. Dit wys die kant waarvandaan die wind waai. 'n Higrometer meet vogtigheid.`,
          `Meteorologists measure the weather with instruments. A thermometer measures temperature (°C) and is kept in the shade in a white Stevenson screen. A rain gauge measures rain in mm. A barometer measures air pressure (hPa). An anemometer (spinning cups) measures wind speed, and a wind vane or windsock shows the wind direction. It points into the wind, to where the wind comes from. A hygrometer measures humidity.`,
        ],
        undefined,
        undefined,
        dg(
          `<rect x="0" y="262" width="400" height="38" fill="#bfe0a8" stroke="#333" stroke-width="2"/>
<rect x="116" y="60" width="8" height="205" fill="#9aa0a6" stroke="#333" stroke-width="2"/>
<path d="M90 48 H150 M120 38 V58" stroke="#333" stroke-width="3"/>
<circle cx="90" cy="48" r="8" fill="#f9e2a0" stroke="#333" stroke-width="2"/><circle cx="150" cy="48" r="8" fill="#f9e2a0" stroke="#333" stroke-width="2"/>
<path d="M82 100 H162" stroke="#333" stroke-width="4"/><polygon points="76,100 90,92 90,108" fill="#e74c3c" stroke="#333" stroke-width="2"/><polygon points="162,100 180,88 180,112" fill="#f4a8a8" stroke="#333" stroke-width="2"/>
<rect x="270" y="170" width="90" height="60" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M276 182 H354 M276 196 H354 M276 210 H354" stroke="#333" stroke-width="2"/>
<path d="M278 230 V265 M352 230 V265" stroke="#333" stroke-width="4"/>
<path d="M175 245 L185 225 H215 L225 245 V262 H175 Z" fill="#cfe8fb" stroke="#333" stroke-width="2"/>`,
          [
            [`anemo`, 120, 48, [`Anemometer`, `Anemometer`], [`Die bekertjies draai in die wind; hoe vinniger, hoe sterker die wind.`, `The cups spin in the wind; the faster they spin, the stronger the wind.`]],
            [`vane`, 125, 100, [`Windwyser`, `Wind vane`], [`Die pyl wys na die kant waarvandaan die wind waai.`, `The arrow points to where the wind is coming from.`]],
            [`screen`, 315, 200, [`Stevenson-skerm`, `Stevenson screen`], [`'n Wit kassie met gleuwe; die termometer binne meet die lugtemperatuur in die skadu.`, `A white box with slats; the thermometer inside measures the air temperature in the shade.`]],
            [`rain`, 200, 245, [`Reënmeter`, `Rain gauge`], [`Vang reën op en meet dit in millimeter.`, `Catches rain and measures it in millimetres.`]],
          ],
        ),
      ),
      pg(
        [`Hoe voorspel ons die weer?`, `How do we forecast the weather?`],
        [
          `Die Suid-Afrikaanse Weerdiens (SAWD) versamel metings van weerstasies, weerballonne, satelliete en radar. Kragtige rekenaars gebruik dit om te voorspel hoe die atmosfeer sal verander. 'n Voorspelling vir môre is redelik betroubaar, maar dit raak onseker hoe verder vooruit: klein foute groei. "60 % kans op reën" beteken dat dit op ses uit tien soortgelyke dae sal reën. Daar is ook kleurgekodeerde weerwaarskuwings.`,
          `The South African Weather Service (SAWS) collects measurements from weather stations, weather balloons, satellites and radar. Powerful computers use them to predict how the atmosphere will change. A forecast for tomorrow is fairly reliable, but it gets less certain the further ahead you go: small errors grow. "A 60 % chance of rain" means it will rain on six out of ten similar days. There are also colour-coded weather warnings.`,
        ],
        `satellite`,
      ),
      pg(
        [`Weerkaarte en simbole`, `Weather maps and symbols`],
        [
          `Op 'n weerkaart verbind isobare lyne plekke met dieselfde lugdruk. 'n H merk hoëdruk (mooi weer) en 'n L vir laedruk (wolke, reën). Isobare wat naby aanmekaar lê, beteken sterk wind. 'n Koue front is 'n blou lyn met driehoeke, 'n warm front 'n rooi lyn met halfsirkels. Die driehoeke wys die rigting waarin die front beweeg. Daar is ook simbole vir son, wolk, reën en weerlig.`,
          `On a weather map, isobars are lines joining places with the same air pressure. An H marks high pressure (fine weather) and an L low pressure (clouds, rain). Isobars close together mean strong wind. A cold front is a blue line with triangles, a warm front a red line with semicircles. The triangles point in the direction the front is moving. There are also symbols for sun, cloud, rain and lightning.`,
        ],
        `world-map`,
        undefined,
        dg(
          `<rect x="0" y="0" width="400" height="300" fill="#eef6ff" stroke="#333" stroke-width="2"/>
<circle cx="90" cy="110" r="14" fill="none" stroke="#333" stroke-width="2"/><circle cx="90" cy="110" r="30" fill="none" stroke="#333" stroke-width="2"/><circle cx="90" cy="110" r="46" fill="none" stroke="#333" stroke-width="2"/><circle cx="90" cy="110" r="62" fill="none" stroke="#333" stroke-width="2"/>
<circle cx="310" cy="110" r="22" fill="none" stroke="#333" stroke-width="2"/><circle cx="310" cy="110" r="44" fill="none" stroke="#333" stroke-width="2"/>
<path d="M120 120 Q190 180 150 275" fill="none" stroke="#2a7fc1" stroke-width="4"/>
<polygon points="152,150 168,159 152,168" fill="#2a7fc1"/><polygon points="164,196 180,205 164,214" fill="#2a7fc1"/><polygon points="160,238 176,247 160,256" fill="#2a7fc1"/>`,
          [
            [`low`, 90, 110, [`Laedruk (L)`, `Low pressure (L)`], [`Opstygende lug: wolke, wind en reën.`, `Rising air: clouds, wind and rain.`]],
            [`high`, 310, 110, [`Hoëdruk (H)`, `High pressure (H)`], [`Dalende lug: gewoonlik mooi, helder weer.`, `Sinking air: usually fine, clear weather.`]],
            [`iso`, 90, 48, [`Isobare`, `Isobars`], [`Lyne van gelyke lugdruk. Hoe nader aanmekaar, hoe sterker die wind.`, `Lines of equal air pressure. The closer together, the stronger the wind.`]],
            [`front`, 164, 205, [`Koue front`, `Cold front`], [`Blou lyn met driehoeke wat wys na waar dit beweeg.`, `Blue line with triangles pointing the way it is moving.`]],
          ],
        ),
      ),
      pg(
        [`Weer in Suid-Afrika`, `Weather in South Africa`],
        [
          `Op die Hoëveld kom die meeste reën in die somer as middagse donderstorms, soms met hael. Die Wes-Kaap kry reën in die winter van koue fronte; in die somer lê 'n hoëdruk daar en dit is droog, met die suidoos "Kaapse Dokter". Die Weskus het koue Benguelastroom en misagtige, droë lug; die ooskus het warm Agulhasstroom en meer reën. 'n Bergwind is 'n warm, droë wind wat van die binneland na die kus waai: die lug daal teen die platorand af en word warmer.`,
          `On the Highveld most rain comes in summer as afternoon thunderstorms, sometimes with hail. The Western Cape gets rain in winter from cold fronts; in summer a high-pressure system sits over it and it is dry, with the south-easter "Cape Doctor". The west coast has the cold Benguela Current and foggy, dry air; the east coast has the warm Agulhas Current and more rain. A Berg wind is a hot, dry wind blowing from the interior to the coast: the air sinks down the escarpment and warms up.`,
        ],
        `sun`,
        [`Bergwinde help om veldbrande soos die Knysna-brand van 2017 te versprei, want die wind is warm, droog en sterk.`, `Berg winds help to spread veld fires such as the Knysna fire of 2017, because the wind is hot, dry and strong.`],
      ),
      pg(
        [`Lees 'n voorspelling`, `Reading a forecast`],
        [
          `'n Voorspelling lyk so: "Kaapstad, Dinsdag: min 12 °C, maks 19 °C, 80 % kans op reën, noordwestewind 40 km/h." Dit beteken dit gaan koud en nat wees met 'n sterk wind wat uit die noordweste waai, soos wanneer 'n koue front naderkom. Wanneer die barometer stadig val en wolke verdik, is reën naby. Wanneer dit styg, word die weer beter.`,
          `A forecast looks like this: "Cape Town, Tuesday: min 12 °C, max 19 °C, 80 % chance of rain, north-westerly wind 40 km/h." That means it will be cold and wet with a strong wind from the north-west, as when a cold front approaches. When the barometer falls slowly and clouds thicken, rain is near. When it rises, the weather is improving.`,
        ],
        `umbrella`,
      ),
    ],
    asks: [
      k(1, [`Watter instrument meet temperatuur?`, `Which instrument measures temperature?`], [`'n Termometer`, `A thermometer`], [[`'n Barometer`, `A barometer`], [`'n Anemometer`, `An anemometer`], [`'n Reënmeter`, `A rain gauge`]], [`Termometers meet in grade Celsius.`, `Thermometers measure in degrees Celsius.`]),
      k(1, [`Watter instrument meet windspoed?`, `Which instrument measures wind speed?`], [`'n Anemometer`, `An anemometer`], [[`'n Windwyser`, `A wind vane`], [`'n Termometer`, `A thermometer`], [`'n Barometer`, `A barometer`]], [`Die bekertjies draai vinniger in 'n sterker wind.`, `The cups spin faster in a stronger wind.`]),
      k(1, [`Wat beteken die letter H op 'n weerkaart?`, `What does the letter H on a weather map mean?`], [`Hoëdruk`, `High pressure`], [[`Hael`, `Hail`], [`Hitte`, `Heat`], [`Hoë wind`, `High wind`]], [`H is hoëdruk en bring gewoonlik mooi weer.`, `H is high pressure and usually brings fine weather.`]),
      k(1, [`Wat is 'n bergwind?`, `What is a Berg wind?`], [`'n Warm, droë wind van die binneland na die kus`, `A hot, dry wind from the interior to the coast`], [[`'n Koue wind van die see`, `A cold wind from the sea`], [`'n Wind wat net op berge waai`, `A wind that blows only on mountains`], [`'n Reënwind`, `A rain wind`]], [`Die lug daal af en warm op.`, `The air descends and warms up.`]),
      k(2, [`Wat wys 'n windwyser?`, `What does a wind vane show?`], [`Die windrigting`, `The wind direction`], [[`Die windspoed`, `The wind speed`], [`Die lugdruk`, `The air pressure`], [`Die temperatuur`, `The temperature`]], [`Die pyl wys na waar die wind vandaan kom.`, `The arrow points to where the wind comes from.`]),
      k(2, [`Waarvandaan kry die Wes-Kaap sy reën in die winter?`, `Where does the Western Cape get its winter rain from?`], [`Koue fronte`, `Cold fronts`], [[`Somerstorms`, `Summer storms`], [`Bergwinde`, `Berg winds`], [`Die Agulhasstroom`, `The Agulhas Current`]], [`Fronte beweeg in die winter oor die Kaap.`, `Fronts pass over the Cape in winter.`]),
      k(2, [`Wanneer kry die Hoëveld die meeste reën?`, `When does the Highveld get most of its rain?`], [`Somermiddae as donderstorms`, `On summer afternoons as thunderstorms`], [[`Wintermôre`, `Winter mornings`], [`Heeljaar ewe veel`, `Equally all year`], [`Net in die lente`, `Only in spring`]], [`Warm, vogtige lug veroorsaak somerstorms.`, `Warm, moist air causes summer storms.`]),
      k(2, [`Hoe word 'n koue front op 'n kaart geteken?`, `How is a cold front drawn on a map?`], [`'n Blou lyn met driehoeke`, `A blue line with triangles`], [[`'n Rooi lyn met halfsirkels`, `A red line with semicircles`], [`'n Groen sirkel`, `A green circle`], [`'n Swart kolletjie`, `A black dot`]], [`Die driehoeke wys die rigting van beweging.`, `The triangles show the direction of movement.`]),
      k(2, [`Wat is isobare?`, `What are isobars?`], [`Lyne wat plekke met dieselfde lugdruk verbind`, `Lines joining places with the same air pressure`], [[`Lyne van dieselfde temperatuur`, `Lines of the same temperature`], [`Lyne van dieselfde reënval`, `Lines of the same rainfall`], [`Lyne van dieselfde wolkhoogte`, `Lines of the same cloud height`]], [`Iso beteken gelyk, baro beteken druk.`, `Iso means equal, bar means pressure.`]),
      k(2, [`Wie gee amptelike weervoorspellings in Suid-Afrika?`, `Who gives official weather forecasts in South Africa?`], [`Die Suid-Afrikaanse Weerdiens`, `The South African Weather Service`], [[`Die Departement van Vervoer`, `The Department of Transport`], [`Eskom`, `Eskom`], [`Die Kaapstad-munisipaliteit alleen`, `The City of Cape Town alone`]], [`SAWD versamel data en gee waarskuwings.`, `SAWS collects data and issues warnings.`]),
      k(3, [`Hoekom word 'n termometer in 'n wit skerm in die skadu gehou?`, `Why is a thermometer kept in a white screen in the shade?`], [`Om die lugtemperatuur te meet en nie die son se verhitting nie`, `To measure the air temperature and not the Sun's heating`], [[`Sodat dit nie nat word nie`, `So that it does not get wet`], [`Om dit koud te hou`, `To keep it cold`], [`Sodat die wind dit nie breek nie`, `So the wind does not break it`]], [`In direkte son wys dit te warm.`, `In direct sun it would read too warm.`]),
      k(3, [`Hoekom is 'n bergwind warm?`, `Why is a Berg wind hot?`], [`Die lug daal teen die platorand af en word warmer, en kom van die warm binneland.`, `The air sinks down the escarpment and warms, and comes from the hot interior.`], [[`Dit waai oor die warm see.`, `It blows over the warm sea.`], [`Dit is deur weerlig verhit.`, `It is heated by lightning.`], [`Dit kom van 'n vulkaan.`, `It comes from a volcano.`]], [`Dalende lug word saamgepers en warm op.`, `Sinking air is compressed and warms up.`]),
      k(3, [`'n Voorspelling sê "20 % kans op reën". Wat is die beste betekenis?`, `A forecast says "20 % chance of rain". What is the best meaning?`], [`Reën is onwaarskynlik, maar moontlik.`, `Rain is unlikely but possible.`], [[`Dit sal 20 % van die dag reën.`, `It will rain 20 % of the day.`], [`Dit sal seker reën.`, `It will definitely rain.`], [`Dit sal in 20 % van die land reën, nêrens anders nie.`, `It will rain in 20 % of the country only.`]], [`20 uit 100 soortgelyke dae sal reën.`, `Out of 100 similar days, 20 will have rain.`]),
      k(3, [`Op 'n weerkaart lê isobare baie naby aanmekaar. Wat beteken dit?`, `On a weather map the isobars lie very close together. What does it mean?`], [`Sterk wind`, `Strong wind`], [[`Swak wind`, `Light wind`], [`Mooi, windstil weer`, `Fine, windless weather`], [`Geen wolke`, `No clouds`]], [`Groot drukverskil oor 'n kort afstand gee sterk wind.`, `A big pressure difference over a short distance gives strong wind.`]),
      k(3, [`Hoekom is die Wes-Kaap in die somer droog?`, `Why is the Western Cape dry in summer?`], [`'n Hoëdruk lê daar en keer die fronte.`, `A high-pressure system sits there and blocks the fronts.`], [[`Die see droog op.`, `The sea dries up.`], [`Daar is geen son nie.`, `There is no sun.`], [`Die berge keer die wind.`, `The mountains stop the wind.`]], [`Fronte beweeg dan verder suid.`, `The fronts then move further south.`]),
      k(3, [`Hoekom is voorspellings vir twee weke vooruit minder betroubaar?`, `Why are forecasts for two weeks ahead less reliable?`], [`Klein foute in die metings groei oor tyd.`, `Small errors in the measurements grow over time.`], [[`Die weer verander nie.`, `The weather does not change.`], [`Satelliete werk nie ver vooruit nie.`, `Satellites do not work far ahead.`], [`Weermanne gee nie om nie.`, `Forecasters do not care.`]], [`Die atmosfeer is 'n ingewikkelde stelsel.`, `The atmosphere is a complicated system.`]),
      k(4, [`Johannesburg se voorspelling: min 12 °C, maks 26 °C. Wat is die temperatuurverskil?`, `Johannesburg's forecast: min 12 °C, max 26 °C. What is the temperature range?`], [`14 °C`, `14 °C`], [[`12 °C`, `12 °C`], [`26 °C`, `26 °C`], [`38 °C`, `38 °C`]], [`26 − 12 = 14.`, `26 − 12 = 14.`]),
      k(4, [`'n Koue front is wes van Kaapstad en beweeg ooswaarts. Wat gebeur waarskynlik die volgende dag?`, `A cold front lies west of Cape Town and is moving east. What will probably happen the next day?`], [`Wolke en reën, dan koeler weer`, `Clouds and rain, then cooler weather`], [[`Warm, droë weer`, `Hot, dry weather`], [`Net 'n bergwind`, `Only a Berg wind`], [`Sneeu langs die see`, `Snow along the sea`]], [`Die front bring reën, daarna koeler lug.`, `The front brings rain, then cooler air.`]),
      k(4, [`'n Reënmeter wys 15 mm op Maandag, 0 mm Dinsdag en 7 mm Woensdag. Hoeveel is dit altesaam?`, `A rain gauge shows 15 mm on Monday, 0 mm Tuesday and 7 mm Wednesday. What is the total?`], [`22 mm`, `22 mm`], [[`15 mm`, `15 mm`], [`7 mm`, `7 mm`], [`8 mm`, `8 mm`]], [`15 + 0 + 7 = 22.`, `15 + 0 + 7 = 22.`]),
      k(4, [`Hoekom is veldbrande tydens 'n bergwind veral gevaarlik?`, `Why are veld fires especially dangerous during a Berg wind?`], [`Die wind is warm, droog en sterk, so plante droog uit en die vuur versprei vinnig.`, `The wind is hot, dry and strong, so plants dry out and the fire spreads fast.`], [[`Die wind is nat en koud.`, `The wind is wet and cold.`], [`Dit reën tydens 'n bergwind.`, `It rains during a Berg wind.`], [`Die wind waai nooit tydens 'n bergwind nie.`, `The wind never blows during a Berg wind.`]], [`Droë, warm lug neem vog uit plante.`, `Dry, hot air takes moisture out of plants.`]),
      k(4, [`'n Windwyser se pyl wys na die suidooste. Uit watter rigting waai die wind?`, `A wind vane's arrow points to the south-east. From which direction is the wind blowing?`], [`Die suidooste`, `The south-east`], [[`Die noordweste`, `The north-west`], [`Die noordooste`, `The north-east`], [`Die suidweste`, `The south-west`]], [`Die pyl wys in die wind in, na waar dit vandaan kom.`, `The arrow points into the wind, to where it comes from.`]),
      k(5, [`Stasie X kry sy meeste reën van Junie tot Augustus; stasie Y van Desember tot Februarie. Watter stasie is waarskynlik Kaapstad?`, `Station X gets most of its rain from June to August; station Y from December to February. Which station is probably Cape Town?`], [`X`, `X`], [[`Y`, `Y`], [`Albei`, `Both`], [`Nie een nie`, `Neither`]], [`Kaapstad is 'n winterreëngebied.`, `Cape Town is a winter-rainfall area.`]),
      k(5, [`Hoekom is die ooskus van Suid-Afrika natter as die weskus?`, `Why is South Africa's east coast wetter than the west coast?`], [`Die warm Agulhasstroom maak die lug warm en vogtig, die koue Benguelastroom koel dit en gee mis.`, `The warm Agulhas Current makes the air warm and moist, the cold Benguela Current cools it and gives fog.`], [[`Die ooskus lê nader aan die son.`, `The east coast is closer to the Sun.`], [`Die weskus het geen see nie.`, `The west coast has no sea.`], [`Die westewind bring reën oor die weskus in die somer.`, `The westerly wind brings rain over the west coast in summer.`]], [`Warm seewater gee meer verdamping en wolke.`, `Warm seawater gives more evaporation and clouds.`]),
      k(5, [`In die Kaapse winter val die barometer stadig oor ses uur, wolke verdik en die wind draai noordwes. Wat voorspel jy?`, `In Cape winter the barometer falls slowly over six hours, clouds thicken and the wind turns north-westerly. What do you predict?`], [`'n Koue front kom nader; reën volg.`, `A cold front is approaching; rain will follow.`], [[`'n Bergwind kom.`, `A Berg wind is coming.`], [`Helder, warm weer.`, `Clear, warm weather.`], [`'n Hittegolf kom.`, `A heat wave is coming.`]], [`Dalende druk, verdikkende wolke en noordwestewind is tekens van 'n front.`, `Falling pressure, thickening clouds and a north-westerly wind are signs of a front.`]),
    ],
  },
  {
    id: 'earth-biomes',
    title: B(`Klimaatstreke en biome`, `Climate zones and biomes`),
    blurb: B(`Van fynbos tot savanna: waar wat groei en hoekom.`, `From fynbos to savanna: what grows where and why.`),
    pic: 'palm-tree',
    ages: ['6-8', '9-11'],
    pages: [
      pg(
        [`Weer en klimaat`, `Weather and climate`],
        [
          `Weer is wat die lug nou doen: reën, wind, son. Klimaat is die gemiddelde weer oor baie jare, gewoonlik 30 jaar of meer. Klimaat hang af van breedtegraad (hoe ver van die ewenaar), hoogte bokant seevlak (hoe hoër, hoe koeler: ongeveer 6 °C per kilometer), afstand van die see en seestrome. Johannesburg (1 750 m) is koeler as Durban (by die see), al lê hulle op omtrent dieselfde breedtegraad.`,
          `Weather is what the air is doing now: rain, wind, sun. Climate is the average weather over many years, usually 30 years or more. Climate depends on latitude (how far from the equator), height above sea level (the higher, the cooler: about 6 °C per kilometre), distance from the sea and ocean currents. Johannesburg (1 750 m) is cooler than Durban (at the sea), although they lie at about the same latitude.`,
        ],
        `thermometer`,
      ),
      pg(
        [`Klimaatstreke van die wêreld`, `Climate zones of the world`],
        [
          `By die ewenaar val die son se strale amper reguit af, daarom is dit warm. Hoe verder jy gaan, hoe skuinser val hulle en hoe koeler en met sterker seisoene. Die wêreld het drie hoofstreke volgens breedtegraad: die tropiese streek (tussen die Kreefskeerkring en die Steenbokskeerkring, 23,5° N en S), die gematigde streke en die poolstreke (bokant 66,5°). Daar is ook droë gebiede soos die Sahara en Kalahari. Suid-Afrika lê meestal in die subtropiese en gematigde streke.`,
          `At the equator the Sun's rays fall almost straight down, which is why it is hot. The farther you go, the more slanted they fall and the cooler it is, with stronger seasons. The world has three main zones by latitude: the tropical zone (between the Tropic of Cancer and the Tropic of Capricorn, 23.5° N and S), the temperate zones and the polar zones (beyond 66.5°). There are also dry regions such as the Sahara and the Kalahari. South Africa lies mostly in the subtropical and temperate zones.`,
        ],
        undefined,
        undefined,
        dg(
          `<defs><clipPath id="earth13clip"><circle cx="200" cy="150" r="120"/></clipPath></defs>
<g clip-path="url(#earth13clip)">
<rect x="80" y="30" width="240" height="10" fill="#dff0ff"/>
<rect x="80" y="40" width="240" height="62" fill="#cfe9b8"/>
<rect x="80" y="102" width="240" height="96" fill="#f6c46b"/>
<rect x="80" y="198" width="240" height="62" fill="#cfe9b8"/>
<rect x="80" y="260" width="240" height="10" fill="#dff0ff"/>
</g>
<circle cx="200" cy="150" r="120" fill="none" stroke="#333" stroke-width="2"/>
<path d="M80 150 H320" stroke="#333" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M92 102 H308 M92 198 H308 M121 40 H279 M121 260 H279" stroke="#333" stroke-width="1.5" stroke-dasharray="3 3"/>
<circle cx="244" cy="208" r="4" fill="#e11" stroke="#333" stroke-width="1.5"/>`,
          [
            [`tropic`, 150, 125, [`Tropiese streek`, `Tropical zone`], [`Warm die hele jaar; die son staan hoog.`, `Warm all year; the Sun stands high.`]],
            [`temperate`, 200, 72, [`Gematigde streek`, `Temperate zone`], [`Matig warm somers en koel winters, vier seisoene.`, `Mild summers and cool winters, four seasons.`]],
            [`polar`, 200, 34, [`Poolstreek`, `Polar zone`], [`Baie koud; die son staan laag.`, `Very cold; the Sun stands low.`]],
            [`equator`, 280, 150, [`Ewenaar (0°)`, `Equator (0°)`], [`Die lyn wat die Aarde in 'n noordelike en suidelike halfrond verdeel.`, `The line that divides the Earth into northern and southern hemispheres.`]],
            [`sa`, 244, 208, [`Suid-Afrika`, `South Africa`], [`Net suid van die Steenbokskeerkring, in die gematigde streek en subtropiese gebied.`, `Just south of the Tropic of Capricorn, in the temperate and subtropical region.`]],
          ],
        ),
      ),
      pg(
        [`Wat is 'n bioom?`, `What is a biome?`],
        [
          `'n Bioom is 'n groot gebied met 'n eie klimaat en 'n eie soort plante en diere. Die belangrikste faktore is reënval en temperatuur. Die wêreld se groot bioome is tropiese reënwoud (warm en baie nat), savanna (grasveld met verspreide bome), woestyn (baie droog), grasveld, gematigde woud, taiga (naaldwoud) en toendra (baie koud, geen bome).`,
          `A biome is a large region with its own climate and its own kind of plants and animals. The most important factors are rainfall and temperature. The world's major biomes are tropical rainforest (hot and very wet), savanna (grassland with scattered trees), desert (very dry), grassland, temperate forest, taiga (conifer forest) and tundra (very cold, no trees).`,
        ],
        `evergreen-tree`,
      ),
      pg(
        [`Bioome van Suid-Afrika`, `Biomes of South Africa`],
        [
          `Suid-Afrika het nege bioome. Fynbos (Kaap): winterreën, vuurbestande struike en proteas; baie plante kom nêrens anders voor nie. Karoo: droog, met bossies en vetplante (Sukkulente Karoo teen die weskus, Nama-Karoo in die binneland). Savanna (die grootste, soos Kruger): somerreën, gras en bome, soos kameeldoring en maroela. Grasveld (Hoëveld): somerreën, ryp en vuur, byna geen bome. Woud (soos Knysna): klein, baie nat, met geelhoutbome.`,
          `South Africa has nine biomes. Fynbos (Cape): winter rain, fire-adapted shrubs and proteas; many plants occur nowhere else. Karoo: dry, with small bushes and succulents (the Succulent Karoo along the west coast, the Nama Karoo in the interior). Savanna (the biggest, like Kruger): summer rain, grass and trees, such as camel thorn and marula. Grassland (Highveld): summer rain, frost and fire, almost no trees. Forest (like Knysna): small, very wet, with yellowwood trees.`,
        ],
        `elephant`,
        [`Die Kaapse Blommeryk is die kleinste, maar een van die ryk blommeryke ter wêreld, met ongeveer 9 000 plantspesies.`, `The Cape Floral Kingdom is the smallest but one of the richest floral kingdoms in the world, with about 9 000 plant species.`],
        dg(
          `<polygon points="20,159.5 96.3,155.2 96.3,76.3 111.6,89.5 227.1,96 248.9,47.8 301.2,17.2 342.6,23.8 357.9,78.5 357.9,120.1 377.5,121.2 336.1,188 303.4,223 268.5,255.9 218.4,277.8 96.3,295.3 63.6,284.4 50.5,255.9 59.2,236.2 28.7,173.8" fill="#e8dcae" stroke="#333" stroke-width="2"/>
<polygon points="96.3,155.2 194.4,159.5 205.3,163.9 227.1,107 303.4,91.6 325.2,124.5 357.9,120.1 357.9,78.5 342.6,23.8 301.2,17.2 248.9,47.8 227.1,96 111.6,89.5 96.3,76.3" fill="#e6c77a" stroke="#333" stroke-width="1.5"/>
<polygon points="205.3,163.9 227.1,107 303.4,91.6 325.2,124.5 314.3,157.3 292.5,201.1 259.8,223 227.1,212.1 205.3,185.8" fill="#b9dc8e" stroke="#333" stroke-width="1.5"/>
<polygon points="63.6,163.9 172.6,159.5 205.3,179.2 227.1,223 205.3,260.3 150.8,266.9 107.2,255.9 81,234 78.9,196.8" fill="#e7b88a" stroke="#333" stroke-width="1.5"/>
<polygon points="22.2,161.7 63.6,163.9 78.9,196.8 81,234 57.1,238.4 59.2,236.2 28.7,173.8" fill="#f0a8a8" stroke="#333" stroke-width="1.5"/>
<polygon points="57.1,238.4 81,234 107.2,255.9 150.8,266.9 205.3,273.4 218.4,277.8 96.3,295.3 63.6,284.4 50.5,255.9" fill="#a9d6a0" stroke="#333" stroke-width="1.5"/>
<circle cx="166" cy="276" r="5" fill="#3d8b4f" stroke="#333" stroke-width="1.5"/>
<ellipse cx="275" cy="179" rx="25" ry="20" fill="#fff" stroke="#333" stroke-width="1.5"/>`,
          [
            [`fynbos`, 107, 269, [`Fynbos`, `Fynbos`], [`Winterreën-gebied in die Kaap; vuurbestande struike, proteas en baie unieke plante.`, `Winter-rainfall region in the Cape; fire-adapted shrubs, proteas and many unique plants.`]],
            [`succ`, 50, 186, [`Sukkulente Karoo`, `Succulent Karoo`], [`Baie droog; vol vetplante wat water bêre.`, `Very dry; full of succulents that store water.`]],
            [`nama`, 151, 223, [`Nama-Karoo`, `Nama Karoo`], [`Droë binneland met bossies en grasse; skaapboerdery.`, `Dry interior with small bushes and grasses; sheep farming.`]],
            [`savanna`, 319, 70, [`Savanna`, `Savanna`], [`Die grootste bioom, met gras en bome; Kruger-wildtuin se tuiste.`, `The biggest biome, with grass and trees; home of the Kruger National Park.`]],
            [`grass`, 266, 146, [`Grasveld`, `Grassland`], [`Die Hoëveld: somerreën, ryp in die winter, byna geen bome.`, `The Highveld: summer rain, winter frost, almost no trees.`]],
            [`forest`, 166, 276, [`Woud`, `Forest`], [`Klein, baie nat kolle soos by Knysna.`, `Small, very wet patches like Knysna.`]],
          ],
        ),
      ),
      pg(
        [`Aanpassings`, `Adaptations`],
        [
          `Plante en diere pas by hul bioom aan. Vetplante bêre water in hul blare. Fynbos-plante het harde blare en saad wat na 'n brand ontkiem; fynbos brand elke 10–15 jaar. Savannabome soos die maroela verloor blare in die droë winter. Grasveldgras het diep wortels wat vuur en ryp oorleef. Hierdie aanpassings wys hoekom jy 'n kameeldoring nie in die fynbos vind nie.`,
          `Plants and animals adapt to their biome. Succulents store water in their leaves. Fynbos plants have tough leaves and seeds that sprout after a fire; fynbos burns every 10–15 years. Savanna trees such as the marula lose their leaves in the dry winter. Grassland grasses have deep roots that survive fire and frost. These adaptations explain why you do not find a camel thorn in the fynbos.`,
        ],
        `cactus`,
      ),
    ],
    asks: [
      k(1, [`Wat is klimaat?`, `What is climate?`], [`Die gemiddelde weer oor baie jare`, `The average weather over many years`], [[`Die weer van vandag`, `Today's weather`], [`Net die temperatuur`, `Only the temperature`], [`Net die wind`, `Only the wind`]], [`Klimaat word oor minstens ongeveer 30 jaar gemeet.`, `Climate is measured over at least about 30 years.`]),
      k(1, [`In watter bioom lê die Kruger-wildtuin?`, `In which biome does the Kruger National Park lie?`], [`Savanna`, `Savanna`], [[`Fynbos`, `Fynbos`], [`Woud`, `Forest`], [`Toendra`, `Tundra`]], [`Savanna het gras en verspreide bome.`, `Savanna has grass and scattered trees.`]),
      k(1, [`In watter deel van Suid-Afrika groei fynbos?`, `In which part of South Africa does fynbos grow?`], [`Die Wes-Kaap en Kaapse kus`, `The Western Cape and Cape coast`], [[`Limpopo`, `Limpopo`], [`Gauteng`, `Gauteng`], [`KwaZulu-Natal`, `KwaZulu-Natal`]], [`Fynbos kom saam met winterreën in die Kaap voor.`, `Fynbos goes with winter rain in the Cape.`]),
      k(1, [`Watter klimaatstreek is naby die ewenaar?`, `Which climate zone is near the equator?`], [`Tropies`, `Tropical`], [[`Pool`, `Polar`], [`Gematig`, `Temperate`], [`Toendra`, `Tundra`]], [`Die son staan daar die hoogste.`, `The Sun stands highest there.`]),
      k(2, [`Hoekom is dit by die ewenaar warm?`, `Why is it hot at the equator?`], [`Die son se strale val amper reguit af.`, `The Sun's rays fall almost straight down.`], [[`Dit is nader aan die kern.`, `It is closer to the core.`], [`Daar is geen wolke nie.`, `There are no clouds.`], [`Die Aarde is daar die naaste aan die son.`, `The Earth is closest to the Sun there.`]], [`Reguit strale versprei hul hitte oor 'n kleiner oppervlak.`, `Straight rays spread their heat over a smaller area.`]),
      k(2, [`Hoe lyk die Karoo?`, `What is the Karoo like?`], [`Droog, met bossies en vetplante`, `Dry, with small bushes and succulents`], [[`Nat, met hoë woude`, `Wet, with tall forests`], [`Bedek met ys`, `Covered with ice`], [`Vol groot riviere`, `Full of big rivers`]], [`Die Karoo kry minder as ongeveer 400 mm reën.`, `The Karoo gets less than about 400 mm of rain.`]),
      k(2, [`Wat is kenmerkend van grasveld op die Hoëveld?`, `What is typical of grassland on the Highveld?`], [`Somerreën, ryp in die winter en byna geen bome`, `Summer rain, winter frost and almost no trees`], [[`Winterreën en baie bome`, `Winter rain and many trees`], [`Hele jaar reën en woud`, `Rain all year and forest`], [`Geen reën nie`, `No rain at all`]], [`Ryp en vuur hou die veld oop.`, `Frost and fire keep the veld open.`]),
      k(2, [`Waarvoor is die fynbos beroemd?`, `What is fynbos famous for?`], [`Proteas en baie plante wat nêrens anders voorkom nie`, `Proteas and many plants found nowhere else`], [[`Groot gras vir vee`, `Big grass for cattle`], [`Reuse-bome`, `Giant trees`], [`Sneeu`, `Snow`]], [`Die Kaapse Blommeryk is klein maar uiters ryk.`, `The Cape Floral Kingdom is small but extremely rich.`]),
      k(2, [`Watter bioom in Suid-Afrika is die kleinste?`, `Which biome in South Africa is the smallest?`], [`Woud`, `Forest`], [[`Savanna`, `Savanna`], [`Karoo`, `Karoo`], [`Grasveld`, `Grassland`]], [`Woude is klein, nat kolle soos by Knysna.`, `Forests are small, wet patches like those at Knysna.`]),
      k(2, [`Wat is toendra?`, `What is tundra?`], [`'n Baie koue bioom sonder bome`, `A very cold biome without trees`], [[`'n Warm reënwoud`, `A hot rainforest`], [`'n Droë woestyn`, `A dry desert`], [`'n Bioom met baie vetplante`, `A biome with lots of succulents`]], [`Die grond is dikwels gevries.`, `The ground is often frozen.`]),
      k(3, [`Watter stelling beskryf klimaat, nie weer nie?`, `Which statement describes climate, not weather?`], [`Durban het warm, vogtige somers.`, `Durban has hot, humid summers.`], [[`Dit het gister in Durban gereën.`, `It rained in Durban yesterday.`], [`Dit is nou 30 °C in Durban.`, `It is 30 °C in Durban right now.`], [`Vanoggend was daar mis in Durban.`, `There was fog in Durban this morning.`]], [`Klimaat is die gewone patroon oor baie jare.`, `Climate is the usual pattern over many years.`]),
      k(3, [`Port Nolloth (weskus) en Durban lê op omtrent dieselfde breedtegraad, maar Durban is baie natter. Hoekom?`, `Port Nolloth (west coast) and Durban lie at about the same latitude, but Durban is much wetter. Why?`], [`Seestrome: die warm Agulhasstroom by Durban, die koue Benguelastroom by Port Nolloth.`, `Ocean currents: the warm Agulhas Current at Durban, the cold Benguela Current at Port Nolloth.`], [[`Port Nolloth lê hoër bokant seevlak.`, `Port Nolloth lies higher above sea level.`], [`Durban lê nader aan die ewenaar.`, `Durban lies much nearer the equator.`], [`Port Nolloth het geen see nie.`, `Port Nolloth has no sea.`]], [`Warm seewater gee meer verdamping en reën.`, `Warm seawater gives more evaporation and rain.`]),
      k(3, [`Hoekom spruit fynbos-plante weer na 'n brand?`, `Why do fynbos plants grow back after a fire?`], [`Hulle is aangepas by gereelde brande en hul saad ontkiem ná vuur.`, `They are adapted to regular fires and their seeds sprout after fire.`], [[`Hulle hou nie van reën nie.`, `They do not like rain.`], [`Vuur is vir hulle water.`, `Fire is water for them.`], [`Hulle is van metaal.`, `They are made of metal.`]], [`Vuur is deel van die fynbos se natuurlike siklus.`, `Fire is part of the fynbos's natural cycle.`]),
      k(3, [`Watter bioom het vetplante wat water in hul blare bêre?`, `Which biome has succulents that store water in their leaves?`], [`Die Sukkulente Karoo`, `The Succulent Karoo`], [[`Die woud`, `The forest`], [`Die grasveld`, `The grassland`], [`Die taiga`, `The taiga`]], [`Droë gebiede vereis waterbewaring.`, `Dry areas call for storing water.`]),
      k(3, [`Wat kenmerk savanna?`, `What is typical of savanna?`], [`Somerreën en droë winters met gras en verspreide bome`, `Summer rain and dry winters with grass and scattered trees`], [[`Konstante reën en digte woud`, `Constant rain and dense forest`], [`Geen reën en net sand`, `No rain and only sand`], [`Ys en sneeu`, `Ice and snow`]], [`Maroela en kameeldoring is tipiese savannabome.`, `Marula and camel thorn are typical savanna trees.`]),
      k(3, [`Wat kenmerk die Knysna-woud?`, `What is typical of the Knysna forest?`], [`Reën die hele jaar en hoë bome soos geelhout`, `Rain all year and tall trees such as yellowwood`], [[`Baie min reën`, `Very little rain`], [`Net gras`, `Only grass`], [`Sneeu in die winter`, `Snow in winter`]], [`Genoeg vog laat woud groei.`, `Enough moisture lets forest grow.`]),
      k(4, [`Johannesburg lê 1 750 m bokant seevlak. Ongeveer hoeveel koeler is dit as by die see (6 °C per km)?`, `Johannesburg lies 1 750 m above sea level. About how much cooler than at the sea is it (6 °C per km)?`], [`Omtrent 10 °C`, `About 10 °C`], [[`Omtrent 1 °C`, `About 1 °C`], [`Omtrent 20 °C`, `About 20 °C`], [`Dit is dieselfde`, `It is the same`]], [`1,75 × 6 is ongeveer 10,5.`, `1.75 × 6 is about 10.5.`]),
      k(4, [`Plek A: 150 mm; bossies. B: 700 mm somerreën; gras en bome. C: 600 mm winterreën; proteas. D: 1 200 mm die hele jaar; hoë bome. Watter een is fynbos?`, `Place A: 150 mm; small bushes. B: 700 mm summer rain; grass and trees. C: 600 mm winter rain; proteas. D: 1 200 mm all year; tall trees. Which is fynbos?`], [`C`, `C`], [[`A`, `A`], [`B`, `B`], [`D`, `D`]], [`Fynbos = winterreën met proteas.`, `Fynbos = winter rain with proteas.`]),
      k(4, [`Oslo (60° N) en Singapoer (1° N): watter een het die groter verskil tussen somer- en wintertemperature?`, `Oslo (60° N) and Singapore (1° N): which has the bigger difference between summer and winter temperatures?`], [`Oslo`, `Oslo`], [[`Singapoer`, `Singapore`], [`Albei ewe veel`, `Both the same`], [`Nie een nie, geen seisoene`, `Neither, there are no seasons`]], [`Hoe verder van die ewenaar, hoe sterker die seisoene.`, `The farther from the equator, the stronger the seasons.`]),
      k(4, [`Fynbos word 80 jaar lank nie gebrand nie. Wat kan gebeur?`, `Fynbos is not burned for 80 years. What may happen?`], [`Die plante word oud en swak en 'n later brand kan baie fel wees.`, `The plants grow old and weak and a later fire can be very fierce.`], [[`Dit word 'n woud.`, `It becomes a forest.`], [`Dit verander in woestyn.`, `It turns into desert.`], [`Niks verander nie.`, `Nothing changes.`]], [`Fynbos het gereelde brande nodig.`, `Fynbos needs regular fires.`]),
      k(4, [`Jy ry van Kaapstad na Kruger. Watter volgorde van bioome sien jy waarskynlik?`, `You drive from Cape Town to Kruger. Which order of biomes do you probably see?`], [`Fynbos, Karoo, grasveld, savanna`, `Fynbos, Karoo, grassland, savanna`], [[`Savanna, grasveld, Karoo, fynbos`, `Savanna, grassland, Karoo, fynbos`], [`Woud, fynbos, Karoo, toendra`, `Forest, fynbos, Karoo, tundra`], [`Karoo, savanna, fynbos, grasveld`, `Karoo, savanna, fynbos, grassland`]], [`Dit gaan van die Kaap oor die droë Karoo en Hoëveld na die Laeveld.`, `It goes from the Cape across the dry Karoo and Highveld to the Lowveld.`]),
      k(5, [`Hoekom het die Hoëveld-grasveld byna geen bome?`, `Why does the Highveld grassland have almost no trees?`], [`Ryp, vuur en wei hou bome weg; gras herstel maklik.`, `Frost, fire and grazing keep trees out; grass recovers easily.`], [[`Daar is te veel reën vir bome.`, `There is too much rain for trees.`], [`Bome kan nie in somerreën groei nie.`, `Trees cannot grow in summer rain.`], [`Daar is geen grond nie.`, `There is no soil.`]], [`Gras groei van onder af en oorleef vuur; jong bome nie.`, `Grass grows from the base and survives fire; young trees do not.`]),
      k(5, [`Spekboom (Oos-Kaap) bêre water in dik blare. Wat dui dit aan oor sy omgewing, en waarom help dit?`, `Spekboom (Eastern Cape) stores water in thick leaves. What does this suggest about its environment, and why does it help?`], [`Dit is droog; die plant kan in droë tye die opgegaarde water gebruik.`, `It is dry; the plant can use the stored water in dry times.`], [[`Dit is baie nat; die plant moet water uitgooi.`, `It is very wet; the plant must get rid of water.`], [`Dit is koud; dik blare hou warm.`, `It is cold; thick leaves keep warm.`], [`Dit is ys; die water is bevrore.`, `It is icy; the water is frozen.`]], [`Waterbergende blare is 'n aanpassing by droogte.`, `Water-storing leaves are an adaptation to drought.`]),
      k(5, [`Fynbos beslaan 'n klein deel van Suid-Afrika, maar het ongeveer 9 000 plantspesies. Hoekom is dit belangrik om dit te beskerm?`, `Fynbos covers a small part of South Africa but has about 9 000 plant species. Why is it important to protect it?`], [`Baie spesies kom nêrens anders voor nie en as dit verdwyn, is hulle vir altyd weg.`, `Many species occur nowhere else and if it disappears, they are gone for ever.`], [[`Fynbos is die enigste bioom met reën.`, `Fynbos is the only biome with rain.`], [`Dit is die grootste bioom.`, `It is the biggest biome.`], [`Fynbos groei in al die bioome.`, `Fynbos grows in all the biomes.`]], [`Spesies wat net in een bioom lewe, is die kwesbaarste.`, `Species living only in one biome are the most vulnerable.`]),
    ],
  },
];
