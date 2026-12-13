# Zoo species sprite families

Generated from `src/zoo/species/*.ts` (206 species, no farm animals). Each species uses exactly one `shape` family; the sprite artist can check the mapping below.
Raptors, owls, songbirds, parrots, peafowl and gamebirds use `bird` (trait table in `art/animals-birds.ts`); flightless/very large birds use `bigbird`; long-legged, swimming and wading birds use `waterbird`.
Hoofed animals pick horn/antler/ear/face variants in `art/animals-quad.ts`. Sea turtles have their own flat-shell drawing in `animals-water.ts`.
Own families for the sea: `whale` (baleen whales), `dolphin` (dolphins, orca, beluga, narwhal), `shark`, `ray` (manta, stingray), `jelly`, `octopus`, `starfish`, `seahorse`, `manatee`, `seal` (seals, sea lions, walrus) and `fish` (clownfish, tang, pufferfish). Spiders and scorpions use `spider` (`art/animals-small.ts`), armadillos and pangolins `armadillo`, hedgehog, porcupines and echidna `spiny`; other insects use `insect` (matched by whole words of the id). Waterbirds (swans, geese, ducks, storks, herons, cranes, ibises, spoonbill, flamingo, pelicans, shoebill) are drawn in `art/animals-wader.ts`.

The Fossil Park (`group: 'prehistoric'`, 20 species, all need 3 stars or more) has its own families: `theropod` (T. rex, Spinosaurus, feathered Velociraptor, Compsognathus), `sauropod` (Brachiosaurus, Diplodocus), `ceratopsian` (Triceratops), `armored` (Stegosaurus, Ankylosaurus), `hadrosaur` (Parasaurolophus, Pachycephalosaurus), `pterosaur` (Pteranodon, Quetzalcoatlus; habitat `aviary`) and `marine-reptile` (Plesiosaurus, Ichthyosaurus, Mosasaurus; habitat `ocean`, live in tanks). The rest reuse a living family and are told apart by id inside it (`art/animals-prehistoric.ts`, `FOSSIL_IN`): woolly mammoth in `elephant`, Smilodon in `bigcat`, giant ground sloth in `sloth` and the dodo in `bigbird`. Fun facts always say how long ago; "T. rex" is spelled out in them (a full stop would be read as the end of a sentence). Species keep their real continent (Dodo: Africa, mammoth: Arctic, sea animals: Ocean).

Every species also has a `continent` (africa, asia, europe, north-america, south-america, oceania, antarctica, arctic, ocean) used by the second build-menu filter; `group` stays the habitat-style tab.


## By continent

- **africa** (56): Dung beetle, Springbok, Impala, Cape dwarf chameleon, Vervet monkey, Warthog, Lilac-breasted roller, African penguin, Meerkat, Baboon spider, Emperor scorpion, Leopard tortoise, Gemsbok, Greater kudu, Ostrich, Blue wildebeest, Chacma baboon, Great white pelican, Puff adder, Verreaux's eagle-owl, Greater flamingo, Cape fur seal, Plains zebra, African grey parrot, Blue crane, Spotted hyena, Serval, Brown hyena, Ring-tailed lemur, Cape mountain zebra, Southern ground hornbill, Honey badger, Southern African python, Cape vulture, Black mamba, Cape buffalo, Dodo, Secretary bird, Aardvark, African fish eagle, African wild dog, Ground pangolin, Nile crocodile, Cheetah, Chimpanzee, Giraffe, Hippopotamus, Okapi, Leopard, African lion, Shoebill, Western lowland gorilla, African elephant, White rhino, Black rhino, Spinosaurus
- **antarctica** (6): Rockhopper penguin, Adélie penguin, Gentoo penguin, King penguin, Emperor penguin, Leopard seal
- **arctic** (8): Reindeer, Snowy owl, Arctic fox, Muskox, Arctic wolf, Walrus, Polar bear, Woolly mammoth
- **asia** (32): Indian peafowl, Japanese macaque, Dromedary camel, Philippine tarsier, Pallas's cat, Asian small-clawed otter, Chinese giant salamander, Red-crowned crane, Markhor, Gharial, Bactrian camel, Binturong, Przewalski's horse, White-handed gibbon, Great hornbill, Malayan tapir, Sloth bear, Reticulated python, Sun bear, Amur leopard, King cobra, Velociraptor, Red panda, Clouded leopard, Siberian tiger, Bengal tiger, Komodo dragon, Bornean orangutan, Snow leopard, Asian elephant, Indian rhino, Giant panda
- **europe** (16): European hedgehog, Red fox, Atlantic puffin, Eurasian otter, White stork, Harbour seal, Red deer, Alpine ibex, Eurasian eagle-owl, European bison, Golden eagle, Eurasian lynx, Bearded vulture, Compsognathus, Brown bear, Iberian lynx
- **north-america** (30): Monarch butterfly, Black-tailed prairie dog, Raccoon, Axolotl, North American river otter, Nine-banded armadillo, Pronghorn, American bison, California sea lion, Grey wolf, American black bear, American alligator, Moose, Puma, Sea otter, Bald eagle, Grizzly bear, West Indian manatee, Pachycephalosaurus, California condor, Parasaurolophus, Pteranodon, Stegosaurus, Ankylosaurus, Sabre-toothed cat, Triceratops, Quetzalcoatlus, Diplodocus, Brachiosaurus, Tyrannosaurus rex
- **ocean** (21): Clownfish, Sea star, Blue tang, Moon jellyfish, Seahorse, Stingray, Common octopus, Green sea turtle, Loggerhead turtle, Ragged-tooth shark, Hammerhead shark, Ichthyosaurus, Bottlenose dolphin, Plesiosaurus, Manta ray, Beluga whale, Great white shark, Whale shark, Southern right whale, Mosasaurus, Orca
- **oceania** (14): Bearded dragon, Red-necked wallaby, Emu, Dingo, Red kangaroo, Quokka, Short-beaked echidna, Common wombat, Southern cassowary, Tasmanian devil, Brown kiwi, Koala, Bird-of-paradise, Platypus
- **south-america** (23): Blue morpho butterfly, Green iguana, Red-eyed tree frog, Hummingbird, Poison dart frog, Llama, Capybara, Toco toucan, Scarlet macaw, Spider monkey, Ocelot, South American tapir, Giant anteater, Maned wolf, Three-toed sloth, Green anaconda, Andean condor, Spectacled bear, Hyacinth macaw, Galápagos giant tortoise, Giant ground sloth, Harpy eagle, Jaguar

## By group

- **africa** (32): Springbok, Impala, Vervet monkey, Warthog, Meerkat, Gemsbok, Greater kudu, Ostrich, Blue wildebeest, Chacma baboon, Plains zebra, Spotted hyena, Serval, Brown hyena, Ring-tailed lemur, Cape mountain zebra, Honey badger, Cape buffalo, Aardvark, African wild dog, Ground pangolin, Cheetah, Chimpanzee, Giraffe, Hippopotamus, Okapi, Leopard, African lion, Western lowland gorilla, African elephant, White rhino, Black rhino
- **americas** (22): Black-tailed prairie dog, Raccoon, Llama, North American river otter, Nine-banded armadillo, Capybara, Pronghorn, American bison, Grey wolf, Spider monkey, American black bear, Ocelot, South American tapir, Moose, Giant anteater, Maned wolf, Puma, Three-toed sloth, Grizzly bear, Spectacled bear, California condor, Jaguar
- **asia** (27): Indian peafowl, Japanese macaque, Dromedary camel, Philippine tarsier, Pallas's cat, Asian small-clawed otter, Chinese giant salamander, Red-crowned crane, Markhor, Gharial, Bactrian camel, Binturong, Przewalski's horse, White-handed gibbon, Malayan tapir, Sloth bear, Sun bear, Amur leopard, Red panda, Clouded leopard, Siberian tiger, Bengal tiger, Bornean orangutan, Snow leopard, Asian elephant, Indian rhino, Giant panda
- **birds** (21): Lilac-breasted roller, African penguin, Hummingbird, Great white pelican, Verreaux's eagle-owl, Greater flamingo, African grey parrot, Blue crane, Toco toucan, Scarlet macaw, Southern ground hornbill, Cape vulture, Great hornbill, Secretary bird, African fish eagle, Bald eagle, Andean condor, Hyacinth macaw, Bird-of-paradise, Harpy eagle, Shoebill
- **europe** (14): European hedgehog, Red fox, Eurasian otter, White stork, Harbour seal, Red deer, Alpine ibex, Eurasian eagle-owl, European bison, Golden eagle, Eurasian lynx, Bearded vulture, Brown bear, Iberian lynx
- **insects** (5): Dung beetle, Monarch butterfly, Blue morpho butterfly, Baboon spider, Emperor scorpion
- **ocean** (22): Clownfish, Sea star, Blue tang, Moon jellyfish, Seahorse, Stingray, Cape fur seal, Common octopus, California sea lion, Green sea turtle, Loggerhead turtle, Ragged-tooth shark, Sea otter, Hammerhead shark, West Indian manatee, Bottlenose dolphin, Manta ray, Beluga whale, Great white shark, Whale shark, Southern right whale, Orca
- **oceania** (12): Red-necked wallaby, Emu, Dingo, Red kangaroo, Quokka, Short-beaked echidna, Common wombat, Southern cassowary, Tasmanian devil, Brown kiwi, Koala, Platypus
- **polar** (14): Atlantic puffin, Rockhopper penguin, Adélie penguin, Reindeer, Gentoo penguin, Snowy owl, Arctic fox, King penguin, Muskox, Arctic wolf, Emperor penguin, Walrus, Leopard seal, Polar bear
- **prehistoric** (20): Dodo, Compsognathus, Velociraptor, Pachycephalosaurus, Ichthyosaurus, Plesiosaurus, Parasaurolophus, Pteranodon, Giant ground sloth, Stegosaurus, Ankylosaurus, Sabre-toothed cat, Woolly mammoth, Triceratops, Quetzalcoatlus, Diplodocus, Brachiosaurus, Mosasaurus, Spinosaurus, Tyrannosaurus rex
- **reptiles** (17): Bearded dragon, Cape dwarf chameleon, Green iguana, Red-eyed tree frog, Axolotl, Poison dart frog, Leopard tortoise, Puff adder, Southern African python, American alligator, Black mamba, Reticulated python, Green anaconda, King cobra, Nile crocodile, Galápagos giant tortoise, Komodo dragon

## By family (shape)

- **ape** (4): White-handed gibbon, Chimpanzee, Bornean orangutan, Western lowland gorilla
- **armadillo** (2): Nine-banded armadillo, Ground pangolin
- **armored** (2): Stegosaurus, Ankylosaurus
- **bear** (9): Binturong, American black bear, Sloth bear, Brown bear, Sun bear, Grizzly bear, Spectacled bear, Polar bear, Giant panda
- **bigbird** (6): Emu, Ostrich, Southern ground hornbill, Dodo, Secretary bird, Southern cassowary
- **bigcat** (10): Puma, Amur leopard, Clouded leopard, Leopard, African lion, Jaguar, Siberian tiger, Bengal tiger, Snow leopard, Sabre-toothed cat
- **bird** (22): Lilac-breasted roller, Hummingbird, Atlantic puffin, Indian peafowl, Verreaux's eagle-owl, Snowy owl, African grey parrot, Eurasian eagle-owl, Toco toucan, Golden eagle, Scarlet macaw, Cape vulture, Great hornbill, African fish eagle, Bearded vulture, Brown kiwi, Bald eagle, Andean condor, California condor, Hyacinth macaw, Bird-of-paradise, Harpy eagle
- **camel** (3): Llama, Dromedary camel, Bactrian camel
- **cat** (7): Pallas's cat, Serval, Ocelot, Eurasian lynx, Cheetah, Red panda, Iberian lynx
- **ceratopsian** (1): Triceratops
- **croc** (3): Gharial, American alligator, Nile crocodile
- **dog** (9): Red fox, Dingo, Arctic fox, Spotted hyena, Grey wolf, Brown hyena, Arctic wolf, Maned wolf, African wild dog
- **dolphin** (3): Bottlenose dolphin, Beluga whale, Orca
- **elephant** (3): African elephant, Asian elephant, Woolly mammoth
- **fish** (2): Clownfish, Blue tang
- **frog** (4): Red-eyed tree frog, Axolotl, Poison dart frog, Chinese giant salamander
- **hadrosaur** (2): Pachycephalosaurus, Parasaurolophus
- **hippo** (1): Hippopotamus
- **hoofed** (18): Springbok, Impala, Gemsbok, Greater kudu, Blue wildebeest, Reindeer, Red deer, Pronghorn, Alpine ibex, Plains zebra, American bison, Markhor, European bison, Muskox, Cape mountain zebra, Przewalski's horse, Cape buffalo, Moose
- **insect** (3): Dung beetle, Monarch butterfly, Blue morpho butterfly
- **jelly** (1): Moon jellyfish
- **manatee** (1): West Indian manatee
- **marine-reptile** (3): Ichthyosaurus, Plesiosaurus, Mosasaurus
- **marsupial** (6): Red-necked wallaby, Red kangaroo, Quokka, Common wombat, Tasmanian devil, Koala
- **octopus** (1): Common octopus
- **otter** (6): Eurasian otter, North American river otter, Asian small-clawed otter, Honey badger, Sea otter, Platypus
- **penguin** (6): African penguin, Rockhopper penguin, Adélie penguin, Gentoo penguin, King penguin, Emperor penguin
- **pig** (5): Warthog, South American tapir, Malayan tapir, Aardvark, Giant anteater
- **primate** (6): Vervet monkey, Chacma baboon, Japanese macaque, Philippine tarsier, Ring-tailed lemur, Spider monkey
- **pterosaur** (2): Pteranodon, Quetzalcoatlus
- **ray** (2): Stingray, Manta ray
- **reptile** (4): Bearded dragon, Cape dwarf chameleon, Green iguana, Komodo dragon
- **rhino** (3): Indian rhino, White rhino, Black rhino
- **rodent** (4): Black-tailed prairie dog, Raccoon, Meerkat, Capybara
- **sauropod** (2): Diplodocus, Brachiosaurus
- **seahorse** (1): Seahorse
- **seal** (5): Harbour seal, Cape fur seal, California sea lion, Walrus, Leopard seal
- **shark** (4): Ragged-tooth shark, Hammerhead shark, Great white shark, Whale shark
- **sloth** (2): Three-toed sloth, Giant ground sloth
- **snake** (6): Puff adder, Southern African python, Black mamba, Reticulated python, Green anaconda, King cobra
- **spider** (2): Baboon spider, Emperor scorpion
- **spiny** (2): European hedgehog, Short-beaked echidna
- **starfish** (1): Sea star
- **tall** (2): Giraffe, Okapi
- **theropod** (4): Compsognathus, Velociraptor, Spinosaurus, Tyrannosaurus rex
- **turtle** (4): Leopard tortoise, Green sea turtle, Loggerhead turtle, Galápagos giant tortoise
- **waterbird** (6): White stork, Great white pelican, Greater flamingo, Blue crane, Red-crowned crane, Shoebill
- **whale** (1): Southern right whale

## Cut to about 200

The catalogue was cut from 397 to 206 (no farm animals, no near-duplicates, no obscure kinds; the farm group is gone). `src/zoo/species/retired.ts` maps every removed id to the closest kept animal (same family, continent and size), which `mend` in `state.ts` uses when an old save is loaded. The full list is in the pull request notes.
