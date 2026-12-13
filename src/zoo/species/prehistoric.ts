// The Fossil Park: animals that died out (dinosaurs, sea reptiles, flying reptiles, ice-age giants and a few that
// people lost much more recently). The whole group opens at three stars. Facts are the well-established ones, with
// "how long ago" in every one. Where a species lived (its continent) is in CONTINENT_OF in make.ts.
import { build } from './make';

export const PREHISTORIC = build('prehistoric', [
  // ----- dinosaurs -----
  ['tyrannosaurus-rex', 'Tyrannosourus rex', 'Tyrannosaurus rex', 'forest', 'theropod', 4, 16, 1, 2, 'meat', 1, 19500, 5, 10, 0, '#6c8a4a', '#e3d28a',
    "Tyrannosourus rex het omtrent 67 miljoen jaar gelede geleef. Sy arms was klein, maar sommige van sy tande was so lank soos 'n piesang.", 'Tyrannosaurus rex lived about 67 million years ago. Its arms were tiny, but some of its teeth were as long as a banana.'],
  ['triceratops', 'Triceratops', 'Triceratops', 'grass', 'ceratopsian', 4, 14, 1, 3, 'plants', 0, 15500, 5, 10, 0, '#8a9a5a', '#c8553a',
    "Triceratops beteken 'driehoring-gesig'. Hy het omtrent 68 miljoen jaar gelede geleef en sy groot nekskild het sy nek beskerm.", "Triceratops means 'three-horned face'. It lived about 68 million years ago, and its big frill protected its neck."],
  ['stegosaurus', 'Stegosourus', 'Stegosaurus', 'grass', 'armored', 4, 14, 1, 2, 'plants', 0, 9000, 4, 9, 0, '#6a9a5a', '#e0883a',
    'Stegosourus het omtrent 150 miljoen jaar gelede geleef. Tyrannosourus rex het nader aan ons tyd geleef as aan Stegosourus se tyd!', 'Stegosaurus lived about 150 million years ago. So Tyrannosaurus rex lived closer to our time than to the time of Stegosaurus!'],
  ['velociraptor', 'Velociraptor', 'Velociraptor', 'desert', 'theropod', 2, 5, 2, 4, 'meat', 1, 5500, 3, 9, 0, '#b8703c', '#2e5a8a',
    'Velociraptor was net so groot soos \'n kalkoen en het vere gehad. Hy het omtrent 75 miljoen jaar gelede geleef.', 'Velociraptor was only as big as a turkey and had feathers. It lived about 75 million years ago.'],
  ['brachiosaurus', 'Brachiosourus', 'Brachiosaurus', 'forest', 'sauropod', 4, 22, 1, 2, 'plants', 0, 17500, 5, 10, 0, '#7a9a6a', '#e8dca0',
    'Brachiosourus het omtrent 150 miljoen jaar gelede geleef. Hy was so hoog soos \'n gebou van vier verdiepings en het blare van die boomtoppe geëet.', 'Brachiosaurus lived about 150 million years ago. It was as tall as a four-storey building and ate leaves from the tops of trees.'],
  ['diplodocus', 'Diplodocus', 'Diplodocus', 'grass', 'sauropod', 4, 20, 1, 2, 'plants', 0, 16500, 5, 9, 0, '#7a9aa6', '#d8cfa8',
    'Diplodocus was omtrent 25 meter lank, so lank soos twee busse. Hy het omtrent 150 miljoen jaar gelede geleef.', 'Diplodocus was about 25 metres long, as long as two buses. It lived about 150 million years ago.'],
  ['ankylosaurus', 'Ankylosourus', 'Ankylosaurus', 'forest', 'armored', 3, 10, 1, 1, 'plants', 0, 12000, 5, 9, 0, '#8a7a5a', '#c8b88a',
    "Ankylosourus was met beenpantser bedek en het 'n swaar klub aan sy stert gehad. Hy het omtrent 67 miljoen jaar gelede geleef.", 'Ankylosaurus was covered in bony armour and had a heavy club on its tail. It lived about 67 million years ago.'],
  ['spinosaurus', 'Spinosourus', 'Spinosaurus', 'wetland', 'theropod', 4, 18, 1, 1, 'fish', 1, 18500, 5, 10, 1, '#5a7a8a', '#d8602a',
    "Spinosourus het omtrent 95 miljoen jaar gelede in Afrika geleef. Hy het 'n groot seil op sy rug gehad en vis geëet.", 'Spinosaurus lived about 95 million years ago in Africa. It had a big sail on its back and ate fish.'],
  ['parasaurolophus', 'Parasaurolophus', 'Parasaurolophus', 'forest', 'hadrosaur', 3, 11, 2, 4, 'plants', 0, 8500, 4, 9, 0, '#4a9a8a', '#e8c43a',
    "Parasaurolophus het omtrent 76 miljoen jaar gelede geleef. Sy lang hol kam het dalk soos 'n trompet harde geluide gemaak.", 'Parasaurolophus lived about 76 million years ago. Its long hollow crest may have worked like a trumpet to make loud calls.'],
  ['pachycephalosaurus', 'Pachycephalosourus', 'Pachycephalosaurus', 'rock', 'hadrosaur', 3, 7, 1, 3, 'plants', 0, 6800, 4, 8, 0, '#a06a4a', '#e8d8b0',
    "Pachycephalosourus beteken 'dikkop-akkedis'. Sy koepelskedel was tot 25 sentimeter dik en hy het omtrent 68 miljoen jaar gelede geleef.", "Pachycephalosaurus means 'thick-headed lizard'. Its domed skull was up to 25 centimetres thick, and it lived about 68 million years ago."],
  ['compsognathus', 'Compsognathus', 'Compsognathus', 'forest', 'theropod', 1, 3, 2, 4, 'meat', 1, 3800, 3, 8, 0, '#7aaa4a', '#e0e8a0',
    "Compsognathus was net so groot soos 'n hoender. Hy het omtrent 150 miljoen jaar gelede geleef en klein akkedisse geëet.", 'Compsognathus was only about as big as a chicken. It lived about 150 million years ago and ate small lizards.'],
  // ----- flying reptiles -----
  ['pteranodon', 'Pteranodon', 'Pteranodon', 'aviary', 'pterosaur', 3, 8, 2, 4, 'fish', 0, 8500, 4, 9, 1, '#a0705a', '#d84a3a',
    "Pteranodon was nie 'n dinosourus nie, maar 'n vlieënde reptiel. Sy vlerke was omtrent 6 meter breed en hy het omtrent 85 miljoen jaar gelede geleef.", 'Pteranodon was not a dinosaur but a flying reptile. Its wings spread about 6 metres, and it lived about 85 million years ago.'],
  ['quetzalcoatlus', 'Quetzalcoatlus', 'Quetzalcoatlus', 'aviary', 'pterosaur', 4, 12, 1, 2, 'meat', 0, 16000, 5, 10, 0, '#9a8a8a', '#d86a5a',
    "Quetzalcoatlus was so hoog soos 'n kameelperd as hy gestaan het, en sy vlerke was omtrent 10 meter breed. Hy het omtrent 68 miljoen jaar gelede geleef.", 'Quetzalcoatlus was as tall as a giraffe when it stood, and its wings spread about 10 metres. It lived about 68 million years ago.'],
  // ----- the sea -----
  ['plesiosaurus', 'Plesiosourus', 'Plesiosaurus', 'ocean', 'marine-reptile', 3, 16, 1, 2, 'fish', 0, 8000, 4, 9, 1, '#4a8aa8', '#d8e8e0',
    "Plesiosourus was 'n seereptiel met vier vlerkpote en 'n lang nek. Hy het omtrent 200 miljoen jaar gelede geleef, maar was nie 'n dinosourus nie.", 'Plesiosaurus was a sea reptile with four flippers and a long neck. It lived about 200 million years ago, but it was not a dinosaur.'],
  ['ichthyosaurus', 'Ichthyosourus', 'Ichthyosaurus', 'ocean', 'marine-reptile', 3, 14, 2, 4, 'fish', 0, 7000, 4, 8, 1, '#5a7a9a', '#e8eef0',
    "Ichthyosourus het soos 'n dolfyn gelyk, maar was 'n reptiel. Hy het omtrent 200 miljoen jaar gelede geleef en lewende kleintjies in die see gekry.", 'Ichthyosaurus looked like a dolphin but was a reptile. It lived about 200 million years ago and gave birth to live babies in the sea.'],
  ['mosasaurus', 'Mosasourus', 'Mosasaurus', 'ocean', 'marine-reptile', 4, 24, 1, 1, 'meat', 1, 17500, 5, 10, 1, '#4a6a5a', '#c8d0a0',
    "Mosasourus was 'n reuse-seeakkedis van tot 12 meter lank. Hy het omtrent 70 miljoen jaar gelede geleef.", 'Mosasaurus was a giant sea lizard up to 12 metres long. It lived about 70 million years ago.'],
  // ----- before the dinosaurs -----
  // ----- the Ice Age and after -----
  ['woolly-mammoth', 'Wolhaarmammoet', 'Woolly mammoth', 'arctic', 'elephant', 4, 16, 2, 4, 'plants', 0, 15000, 5, 10, 0, '#7a4a2a', '#e8d8b0',
    "Wolhaarmammoette het growwe pels en lang geboë slagtande gehad. Die laaste een het omtrent 4 000 jaar gelede op 'n eiland geleef.", 'Woolly mammoths had shaggy fur and long curved tusks. The last ones lived on an island about 4,000 years ago.'],
  ['smilodon', 'Sabeltandkat', 'Sabre-toothed cat', 'grass', 'bigcat', 3, 10, 1, 2, 'meat', 1, 13500, 5, 10, 0, '#c8964a', '#7a5028',
    "Smilodon se slagtande was tot 18 sentimeter lank. Hy het tot omtrent 10 000 jaar gelede geleef, maar was nie 'n tier nie.", 'Smilodon had fangs up to 18 centimetres long. It lived until about 10,000 years ago, but it was not a tiger.'],
  ['giant-ground-sloth', 'Reuse-grondluiaard', 'Giant ground sloth', 'forest', 'sloth', 4, 12, 1, 2, 'plants', 0, 9000, 4, 9, 0, '#8a6a48', '#d8c8a0',
    "Die reuse-grondluiaard was amper so groot soos 'n olifant. Hy het tot omtrent 10 000 jaar gelede in Suid-Amerika geleef.", 'The giant ground sloth was almost as big as an elephant. It lived in South America until about 10,000 years ago.'],
  ['dodo', 'Dodo', 'Dodo', 'jungle', 'bigbird', 2, 4, 2, 4, 'plants', 0, 3500, 3, 8, 0, '#8a8a94', '#e8c840',
    "Die dodo het op die eiland Mauritius gewoon en kon nie vlieg nie. Hy was familie van duiwe en het meer as 300 jaar gelede uitgesterf.", 'The dodo lived on the island of Mauritius and could not fly. It was a relative of pigeons and died out more than 300 years ago.'],
]);
