// The four-legged animals: one engine (body, legs, neck, head, tail) with a
// table of proportions per family and features switched on by the species id
// (a mane for the lion, stripes for the zebra, a hump for the camel ...).
import { type A, catEye, eye, groundShadow, limb, stepPhase, zzz } from './animal-kit';
import { type Ctx, type Pt, ball, blob, clamp, curve, lerp, mix, oval, poly, shade, smooth, stroke, taper } from './kit';

type HeadKind = 'cat' | 'dog' | 'bear' | 'horse' | 'deer' | 'giraffe' | 'camel' | 'elephant' | 'rhino' | 'hippo' | 'pig' | 'rodent' | 'otter' | 'bovine';
type TailKind = 'whip' | 'tuft' | 'short' | 'bushy' | 'curl' | 'rat' | 'horse' | 'none' | 'beaver' | 'stub';
type FootKind = 'paw' | 'hoof' | 'pad' | 'toes' | 'cloven';

interface Q {
  len: number;
  hgt: number;
  leg: number;
  th: number; // leg thickness
  neck: number;
  lean: number; // neck angle from vertical (rad)
  head: HeadKind;
  hs: number;
  hang: number; // head angle when idle
  tail: TailKind;
  tl: number;
  foot: FootKind;
  eatDrop: number;
  hump?: number; // shoulder hump height (L units)
  slope?: number; // rump lower than shoulder
  belly?: number;
  legCol?: string;
  bodyCol?: string;
  pad?: string;
  stripes?: string;
  stripeKind?: 'tiger' | 'zebra' | 'okapi';
  spots?: 'rosette' | 'solid' | 'giraffe' | 'patch' | 'fawn' | 'hyena';
  spotCol?: string;
  mane?: 'lion' | 'zebra' | 'horse' | 'warthog' | 'hyena' | 'bison' | 'short';
  maneCol?: string;
  horns?: 'bull' | 'longhorn' | 'curl' | 'ibex' | 'spiral' | 'twist' | 'bison' | 'crescent' | 'hook' | 'short' | 'lyre' | 'scimitar' | 'fork' | 'boss';
  antlers?: boolean;
  antlerKind?: 'branch' | 'palm' | 'fork';
  ear?: 'round' | 'point' | 'floppy' | 'long' | 'big' | 'small' | 'horse' | 'leaf' | 'side';
  tusks?: boolean;
  trunk?: boolean;
  bigEar?: boolean;
  quills?: boolean;
  humps?: number;
  pointy?: boolean;
  muzzle?: string;
  hornCount?: number;
  ruff?: boolean;
  wool?: boolean;
  fluffy?: boolean;
  tailCol?: string;
  panda?: boolean;
  rings?: string;
  polar?: boolean;
  big?: number;
  beard?: boolean;
}

const base = (o: Partial<Q>): Q => ({ len: 1, hgt: 0.4, leg: 0.3, th: 0.1, neck: 0.1, lean: 1.2, head: 'cat', hs: 0.22, hang: 0, tail: 'short', tl: 0.5, foot: 'paw', eatDrop: 1, ...o });

// ---------- the table of families ----------

function qFor(shape: string, a: A): Q {
  const has = a.has;
  switch (shape) {
    case 'cat': {
      const q = base({ len: 1, hgt: 0.38, leg: 0.3, th: 0.115, neck: 0.04, head: 'cat', hs: 0.22, tail: 'whip', tl: 0.6, foot: 'paw', ear: 'point' });
      if (has('red-panda')) { q.tail = 'bushy'; q.tl = 0.9; q.rings = shade(a.c1, 0.55); q.ear = 'round'; q.leg = 0.22; q.hgt = 0.42; }
      if (has('lynx', 'caracal', 'serval', 'bobcat')) { q.ear = 'point'; q.ruff = true; q.tail = has('lynx', 'bobcat') ? 'stub' : 'whip'; q.leg = 0.36; }
      if (has('serval', 'ocelot', 'leopard-cat', 'wildcat', 'margay')) q.spots = 'solid';
      if (has('serval')) { q.leg = 0.42; q.ear = 'big'; }
      if (has('caracal')) q.ear = 'big';
      if (has('tabby', 'wildcat')) { q.stripes = a.c2; q.stripeKind = 'tiger'; }
      if (has('ocelot', 'margay')) q.spots = 'rosette';
      if (!q.spotCol) q.spotCol = a.c2;
      return q;
    }
    case 'bigcat': {
      const q = base({ len: 1.05, hgt: 0.46, leg: 0.32, th: 0.145, neck: 0.04, head: 'cat', hs: 0.24, tail: 'whip', tl: 0.62, foot: 'paw', ear: 'round' });
      if (has('lion') && !has('lioness')) { q.mane = 'lion'; q.maneCol = a.c2; q.tail = 'tuft'; q.hgt = 0.42; q.hs = 0.22; }
      else if (has('lioness')) q.tail = 'tuft';
      if (has('tiger')) { q.stripes = a.c2; q.stripeKind = 'tiger'; q.hgt = 0.42; q.ruff = true; }
      if (has('leopard', 'jaguar')) { q.spots = 'rosette'; q.spotCol = a.c2; }
      if (has('snow')) { q.spots = 'rosette'; q.spotCol = a.c2; q.tail = 'whip'; q.tl = 0.95; q.fluffy = true; q.ruff = true; }
      if (has('cheetah')) { q.spots = 'solid'; q.spotCol = a.c2; q.hgt = 0.3; q.leg = 0.46; q.len = 1.05; q.hs = 0.19; q.th = 0.08; }
      if (has('smilodon')) { q.len = 0.98; q.hgt = 0.5; q.leg = 0.27; q.th = 0.17; q.tail = 'stub'; q.tl = 0.22; q.hs = 0.25; q.neck = 0.07; q.spots = undefined; q.hang = 0.2; q.legCol = shade(a.c1, 0.88); }
      if (has('panther', 'black')) q.spotCol = shade(a.c1, 0.85);
      if (has('cougar', 'puma', 'mountain')) { q.spots = undefined; q.tail = 'whip'; q.tl = 0.75; }
      return q;
    }
    case 'bear': {
      const q = base({ len: 1, hgt: 0.6, leg: 0.27, th: 0.17, neck: 0.04, head: 'bear', hs: 0.25, hang: 0.18, tail: 'stub', tl: 0.15, foot: 'paw', ear: 'round', hump: 0.07 });
      if (has('polar')) { q.hs = 0.22; q.neck = 0.12; q.lean = 1.4; q.polar = true; q.hgt = 0.54; q.len = 1.1; q.hump = 0.03; q.leg = 0.28; }
      if (has('panda')) { q.panda = true; q.hgt = 0.62; q.leg = 0.24; q.legCol = a.c2; q.hs = 0.26; q.hump = 0; }
      if (has('sun')) { q.len = 0.8; q.hgt = 0.5; }
      if (has('cave')) { q.len = 1.1; q.hgt = 0.64; q.hump = 0.12; q.hs = 0.27; q.leg = 0.25; q.th = 0.19; q.hang = 0.3; }
      if (has('sloth')) { q.fluffy = true; q.ruff = true; }
      if (has('spectacled', 'andean')) q.spotCol = a.c2;
      return q;
    }
    case 'hoofed': {
      const W = a.word;
      const q = base({ len: 1.05, hgt: 0.5, leg: 0.44, th: 0.092, neck: 0.34, lean: 0.85, head: 'horse', hs: 0.24, hang: 0.55, tail: 'tuft', tl: 0.42, foot: 'hoof', eatDrop: 1, ear: 'horse' });
      if (has('zebra', 'quagga')) { q.stripes = a.c2; q.stripeKind = 'zebra'; q.mane = 'zebra'; q.maneCol = a.c2; q.tail = 'tuft'; q.tailCol = a.c2; q.hgt = 0.5; q.leg = 0.46; }
      if (has('quagga')) { q.stripes = shade(a.c1, 0.5); q.maneCol = shade(a.c1, 0.45); q.tailCol = a.c2; q.legCol = a.c2; q.leg = 0.44; q.hgt = 0.5; q.len = 1.0; }
      else if (has('horse', 'pony', 'mustang', 'przewalski')) {
        q.mane = 'horse'; q.maneCol = a.c2; q.tail = 'horse'; q.tl = 0.6; q.hgt = 0.48; q.leg = 0.46; q.tailCol = a.c2;
        if (has('shetland')) { q.leg = 0.3; q.len = 0.95; q.hgt = 0.52; q.hs = 0.26; q.neck = 0.28; q.tl = 0.55; }
        if (has('przewalski')) { q.legCol = shade(a.c1, 0.55); q.hgt = 0.5; q.neck = 0.28; q.hs = 0.27; q.mane = 'short'; q.maneCol = a.c2; q.muzzle = '#e8dcc4'; }
      } else if (W('donkey', 'onager')) { q.ear = 'long'; q.mane = 'short'; q.maneCol = a.c2; q.leg = 0.46; q.hgt = 0.48; q.neck = 0.28; q.tail = 'tuft'; q.tailCol = a.c2; q.muzzle = '#e8dcc4'; q.hs = 0.25; }
      else if (has('deer', 'reindeer', 'caribou', 'elk', 'moose', 'wapiti', 'sika', 'fallow', 'stag')) {
        q.head = 'deer'; q.hs = 0.2; q.antlers = !has('doe', 'fawn'); q.antlerKind = 'branch'; q.tail = 'stub'; q.tl = 0.2; q.leg = 0.46; q.hgt = 0.46; q.neck = 0.32; q.ear = 'leaf'; q.foot = 'cloven'; q.muzzle = mix(a.c1, '#f4ead4', 0.55);
        if (has('roe')) { q.antlerKind = 'fork'; q.len = 0.92; q.leg = 0.44; q.tail = 'none'; q.hs = 0.2; }
        if (has('fallow')) { q.antlerKind = 'palm'; }
        if (has('red-deer', 'elk')) { q.len = 1.1; q.hgt = 0.5; q.neck = 0.36; q.hs = 0.22; }
        if (has('irish')) { q.antlerKind = 'palm'; q.len = 1.12; q.hgt = 0.5; q.neck = 0.34; q.hump = 0.07; q.hs = 0.22; q.ruff = true; }
        if (has('moose')) { q.len = 1.1; q.hgt = 0.56; q.leg = 0.5; q.hump = 0.1; q.neck = 0.2; q.hs = 0.27; q.ruff = true; q.hang = 0.85; q.antlerKind = 'palm'; q.legCol = '#d8d0c0'; q.ear = 'point'; }
        if (has('reindeer', 'caribou')) { q.fluffy = true; q.neck = 0.3; q.leg = 0.42; q.ear = 'point'; }
        if (has('fawn', 'sika', 'fallow', 'axis', 'chital')) { q.spots = 'fawn'; q.spotCol = '#fff6e0'; }
        if (has('white-tailed')) { q.tail = 'tuft'; q.tl = 0.35; q.tailCol = '#fff8ec'; }
      } else if (has('wildebeest', 'gnu')) {
        q.head = 'bovine'; q.hs = 0.25; q.horns = 'hook'; q.mane = 'bison'; q.maneCol = a.c2; q.hump = 0.08; q.slope = 0.06; q.leg = 0.46; q.neck = 0.2; q.beard = true;
        q.foot = 'cloven'; q.tail = 'horse'; q.tailCol = a.c2; q.tl = 0.5; q.hang = 0.7; q.ear = 'point'; q.stripes = a.c2; q.stripeKind = 'okapi'; q.muzzle = shade(a.c1, 0.55);
      } else if (has('bison', 'buffalo', 'yak', 'musk', 'gaur', 'takin')) {
        q.head = 'bovine'; q.hs = 0.26; q.horns = 'bison'; q.mane = 'bison'; q.maneCol = a.c2; q.hump = 0.16; q.slope = 0.08; q.hgt = 0.54; q.leg = 0.34; q.neck = 0.12; q.foot = 'cloven'; q.hang = 0.8; q.ear = 'small'; q.fluffy = false; q.tail = 'tuft'; q.tl = 0.4; q.muzzle = shade(a.c1, 0.7);
        if (has('buffalo')) { q.mane = undefined; q.hump = 0.04; q.slope = 0; q.fluffy = false; q.horns = 'crescent'; q.hgt = 0.5; q.leg = 0.36; q.neck = 0.14; q.ear = 'side'; q.hs = 0.27; q.hang = 0.75; if (has('cape')) { q.horns = 'crescent'; q.hump = 0.06; } q.hang = 0.95; }
        if (has('gaur')) { q.mane = undefined; q.hump = 0.14; q.slope = 0.04; q.fluffy = false; q.horns = 'crescent'; q.legCol = '#e8e0cc'; q.ear = 'side'; q.hgt = 0.56; q.leg = 0.36; q.hang = 0.95; }
        if (has('takin')) { q.horns = 'hook'; q.hump = 0.06; q.slope = 0.04; q.fluffy = false; q.mane = undefined; q.leg = 0.34; q.hgt = 0.52; q.ear = 'side'; q.neck = 0.18; q.muzzle = shade(a.c1, 0.6); q.hang = 0.95; }
        if (has('yak', 'musk')) { q.wool = false; q.fluffy = true; q.maneCol = shade(a.c1, 0.82); q.leg = 0.28; q.hump = 0.1; q.horns = has('yak') ? 'crescent' : 'hook'; q.hgt = 0.56; }
        if (has('yak')) q.tail = 'horse';
        if (has('bison')) q.horns = 'bison';
      } else if (has('cow', 'ox', 'bull', 'cattle', 'nguni', 'longhorn', 'aurochs')) {
        q.head = 'bovine'; q.hs = 0.24; q.horns = 'bull'; q.hgt = 0.52; q.leg = 0.4; q.foot = 'cloven'; q.hang = 0.8; q.neck = 0.16; q.tail = 'tuft'; q.ear = 'side'; q.hump = has('zebu', 'nguni', 'brahman') ? 0.1 : 0;
        if (has('cow', 'dairy')) q.spots = 'patch';
        if (has('aurochs')) { q.horns = 'longhorn'; q.hump = 0.09; q.slope = 0.04; q.hgt = 0.56; q.leg = 0.44; q.len = 1.1; q.muzzle = '#e8dcc4'; q.hang = 0.7; }
        if (has('nguni')) q.spots = 'patch';
        if (has('longhorn')) { q.horns = 'longhorn'; q.spots = 'patch'; q.hump = 0.06; }
        if (has('highland')) { q.fluffy = true; q.wool = false; q.horns = 'bull'; q.leg = 0.3; q.hgt = 0.54; q.hump = 0.04; q.muzzle = shade(a.c1, 0.7); q.stripeKind = undefined; }
        q.spotCol = a.c2;
        q.muzzle = q.muzzle ?? '#f0b0a8';
      } else if (has('goat', 'ibex', 'markhor', 'chamois', 'tahr')) {
        q.head = 'bovine'; q.hs = 0.2; q.horns = 'scimitar'; q.leg = 0.44; q.hgt = 0.44; q.neck = 0.18; q.foot = 'cloven'; q.tail = 'stub'; q.tl = 0.15; q.beard = true; q.hang = 0.6; q.ear = 'side'; q.len = 0.92; q.muzzle = shade(a.c1, 0.85);
        if (has('ibex', 'markhor')) { q.hgt = 0.46; q.len = 1.0; q.th = 0.1; }
        if (has('markhor')) { q.horns = 'twist'; q.mane = 'short'; q.maneCol = mix(a.c1, '#ffffff', 0.55); q.fluffy = false; q.hgt = 0.5; }
        if (has('chamois')) { q.horns = 'hook'; q.beard = false; q.leg = 0.46; q.hgt = 0.42; q.ear = 'leaf'; q.stripes = a.c2; q.stripeKind = 'okapi'; q.len = 0.95; }
        if (has('tahr')) { q.mane = 'bison'; q.maneCol = shade(a.c1, 0.85); q.fluffy = false; q.horns = 'crescent'; q.hgt = 0.48; }
        if (has('mountain-goat')) { q.horns = 'hook'; q.fluffy = true; q.hgt = 0.5; q.leg = 0.36; q.hump = 0.06; q.muzzle = '#2a2a2a'; q.legCol = a.c1; }
        if (has('pygmy', 'boer') || a.id === 'goat') { q.horns = 'short'; }
      } else if (has('sheep', 'ram', 'lamb', 'mouflon', 'bighorn')) {
        q.head = 'bovine'; q.hs = 0.2; q.horns = has('ram', 'mouflon', 'bighorn') ? 'curl' : undefined; q.wool = !has('mouflon', 'bighorn'); q.leg = 0.36; q.hgt = 0.5; q.neck = 0.14; q.foot = 'cloven'; q.tail = 'short'; q.hang = 0.7; q.ear = 'side'; q.len = 0.96; q.muzzle = shade(a.c1, 0.75);
        if (has('dorper')) { q.muzzle = '#2a2a2a'; q.horns = undefined; }
        if (has('bighorn')) { q.len = 1.04; q.hgt = 0.5; q.leg = 0.4; q.hump = 0.04; }
        if (has('mouflon')) { q.spots = 'patch'; q.spotCol = '#f2ecdc'; q.leg = 0.42; }
      } else if (has('okapi')) {
        q.stripes = a.c2; q.stripeKind = 'okapi'; q.hs = 0.19; q.neck = 0.42; q.ear = 'big'; q.slope = 0.05; q.leg = 0.6; q.head = 'giraffe'; q.foot = 'cloven';
      } else if (has('antelope', 'gazelle', 'impala', 'springbok', 'oryx', 'gemsbok', 'kudu', 'eland', 'nyala', 'sable', 'roan', 'bongo', 'dik', 'duiker', 'steenbok', 'hartebeest', 'waterbuck', 'gerenuk', 'dibatag', 'saiga', 'blesbok', 'bontebok', 'tsessebe', 'klipspringer', 'addax', 'sitatunga', 'topi', 'lechwe', 'reedbuck', 'rhebok', 'oribi', 'grysbok', 'suni', 'blackbuck', 'nilgai', 'pronghorn')) {
        q.head = 'deer'; q.hs = 0.2; q.leg = 0.46; q.hgt = 0.44; q.neck = 0.3; q.foot = 'cloven'; q.tail = 'tuft'; q.tl = 0.3; q.ear = 'leaf'; q.muzzle = mix(a.c1, '#f4ead4', 0.5);
        q.horns = has('oryx', 'gemsbok', 'addax') ? 'ibex' : has('kudu', 'nyala', 'bongo', 'sitatunga', 'blackbuck') ? 'spiral' : has('eland') ? 'twist' : has('impala', 'waterbuck', 'lechwe', 'springbok') ? 'lyre' : has('sable', 'roan') ? 'scimitar' : has('pronghorn') ? 'fork' : has('hartebeest', 'blesbok', 'bontebok', 'topi', 'tsessebe', 'nilgai', 'saiga', 'gazelle') ? 'short' : 'ibex';
        if (has('springbok', 'impala', 'gazelle')) { q.stripes = a.c2; q.stripeKind = 'okapi'; }
        if (has('eland')) { q.hgt = 0.5; q.leg = 0.46; q.len = 1.1; q.neck = 0.2; q.hump = 0.07; q.hs = 0.22; }
        if (has('kudu', 'nyala')) { q.stripes = '#f6f2e6'; q.stripeKind = 'okapi'; if (has('kudu')) q.beard = true; if (has('nyala')) { q.mane = 'short'; q.maneCol = '#e8dcc8'; q.legCol = '#d8a860'; } }
        if (has('sable')) { q.hump = 0.06; q.hgt = 0.5; q.len = 1.08; q.mane = 'short'; q.maneCol = a.c1; q.muzzle = '#f4efe4'; }
        if (has('gemsbok')) { q.hgt = 0.5; q.muzzle = '#2a2420'; q.len = 1.08; q.tail = 'horse'; q.tailCol = '#2a2420'; q.legCol = '#d8cdb8'; }
        if (has('impala')) { q.tail = 'tuft'; q.tailCol = '#f4eee2'; }
        if (has('blue-wildebeest', 'blesbok', 'bontebok', 'tsessebe', 'hartebeest', 'topi')) { q.hump = 0.06; q.slope = 0.05; q.head = 'bovine'; q.hs = 0.24; q.ear = 'point'; }
        if (has('blesbok')) { q.muzzle = '#f4eee2'; }
        if (has('nilgai')) { q.hump = 0.1; q.slope = 0.06; q.len = 1.1; q.hgt = 0.5; q.mane = 'short'; q.maneCol = '#3a3a40'; q.tail = 'horse'; q.tailCol = '#3a3a40'; q.hs = 0.23; }
        if (has('blackbuck')) { q.stripes = '#f6f2e8'; q.stripeKind = 'okapi'; q.hgt = 0.44; }
        if (has('saiga')) { q.hgt = 0.46; q.len = 0.95; q.leg = 0.4; q.tail = 'stub'; q.pointy = true; }
        if (has('pronghorn')) { q.hgt = 0.46; q.stripes = '#fff6e8'; q.stripeKind = 'okapi'; q.slope = 0; }
        if (has('duiker', 'dik', 'steenbok', 'suni', 'klipspringer', 'oribi', 'grysbok')) { q.len = 0.8; q.leg = 0.46; q.hgt = 0.34; q.neck = 0.25; q.horns = 'short'; }
      }
      return q;
    }
    case 'tall': {
      const q = base({ len: 0.8, hgt: 0.4, leg: 0.9, th: 0.06, neck: 1.0, lean: 0.38, head: 'giraffe', hs: 0.15, hang: 0.35, tail: 'tuft', tl: 0.4, foot: 'cloven', eatDrop: 0.5, spots: 'giraffe', spotCol: a.c2, slope: 0.1, hump: 0.06, ear: 'big', horns: 'short' });
      if (has('okapi')) { q.spots = undefined; q.stripes = '#f4eee4'; q.stripeKind = 'okapi'; q.neck = 0.5; q.leg = 0.78; q.lean = 0.6; q.len = 0.92; q.hgt = 0.42; q.horns = 'short'; q.hs = 0.17; q.legCol = shade(a.c1, 0.95); q.tail = 'tuft'; }
      return q;
    }
    case 'elephant': {
      const q = base({ len: 1, hgt: 0.62, leg: 0.4, th: 0.2, neck: 0.04, head: 'elephant', hs: 0.34, hang: 0.1, tail: 'tuft', tl: 0.45, foot: 'pad', trunk: true, tusks: true, bigEar: true, ear: 'big', eatDrop: 1 });
      if (has('asian', 'indian')) { q.bigEar = false; q.hs = 0.3; q.hump = 0.1; }
      if (has('mammoth')) { q.bigEar = false; q.hs = 0.34; q.hump = 0.12; q.big = 1; q.leg = 0.3; q.hgt = 0.66; q.slope = 0.03; q.ear = 'small'; }
      if (has('mastodon')) { q.bigEar = false; q.hs = 0.3; q.len = 1.12; q.hgt = 0.56; q.leg = 0.34; q.th = 0.21; q.big = 1; }
      if (has('baby', 'calf')) q.tusks = false;
      return q;
    }
    case 'rhino': {
      const q = base({ len: 1.05, hgt: 0.55, leg: 0.28, th: 0.17, neck: 0.04, head: 'rhino', hs: 0.3, hang: 0.4, tail: 'tuft', tl: 0.3, foot: 'toes', ear: 'point', hornCount: 2 });
      if (has('indian', 'javan', 'one-horn', 'greater')) q.hornCount = 1;
      if (has('woolly')) { q.leg = 0.22; q.hgt = 0.6; q.hump = 0.11; q.hs = 0.28; q.hang = 0.55; }
      return q;
    }
    case 'hippo': {
      const q = base({ len: 1.05, hgt: 0.62, leg: 0.16, th: 0.2, neck: 0.03, head: 'hippo', hs: 0.34, hang: 0.1, tail: 'stub', tl: 0.1, foot: 'toes', ear: 'round', belly: 0.05 });
      if (has('pygmy')) { q.hs = 0.3; }
      return q;
    }
    case 'pig': {
      const q = base({ len: 0.9, hgt: 0.5, leg: 0.2, th: 0.1, neck: 0.03, head: 'pig', hs: 0.24, hang: 0.25, tail: 'curl', tl: 0.3, foot: 'cloven', ear: 'floppy' });
      if (has('warthog')) { q.mane = 'warthog'; q.maneCol = a.c2; q.tusks = true; q.leg = 0.3; q.hgt = 0.45; q.tail = 'tuft'; q.ear = 'point'; q.hs = 0.28; }
      if (has('boar', 'hog')) { q.mane = 'warthog'; q.maneCol = a.c2; q.tusks = true; q.ear = 'point'; q.leg = 0.26; }
      if (has('babirusa')) { q.tusks = true; q.ear = 'small'; }
      if (has('peccary')) { q.mane = 'short'; q.maneCol = a.c2; q.ear = 'point'; q.leg = 0.24; q.len = 0.8; q.tail = 'stub'; }
      if (has('aardvark')) { q.len = 1.0; q.hgt = 0.42; q.hump = 0.07; q.leg = 0.2; q.ear = 'long'; q.tail = 'bushy'; q.tl = 0.55; q.hang = 0.35; q.hs = 0.24; q.foot = 'paw'; q.legCol = shade(a.c1, 0.9); }
      if (has('anteater')) { q.len = 1.0; q.hgt = 0.4; q.hump = 0.08; q.leg = 0.24; q.th = 0.09; q.ear = 'small'; q.tail = 'bushy'; q.tl = 0.8; q.hang = 0.3; q.hs = 0.2; q.foot = 'paw'; q.legCol = '#d6cdb8'; q.tailCol = shade(a.c1, 0.8); }
      if (has('tapir')) { q.head = 'pig'; q.hs = 0.26; q.hgt = 0.5; q.leg = 0.26; q.len = 1.0; q.tail = 'stub'; q.ear = 'round'; q.panda = true; q.pointy = true; q.hump = 0.05; }
      return q;
    }
    case 'dog': {
      const q = base({ len: 1, hgt: 0.34, leg: 0.42, th: 0.075, neck: 0.1, lean: 1.2, head: 'dog', hs: 0.2, hang: 0.15, tail: 'bushy', tl: 0.6, foot: 'paw', ear: 'point', eatDrop: 1 });
      if (has('hyena')) { q.head = 'dog'; q.slope = 0.12; q.hump = 0.1; q.mane = 'hyena'; q.maneCol = a.c2; q.spots = 'hyena'; q.spotCol = a.c2; q.ear = 'round'; q.hgt = 0.42; q.tail = 'short'; q.hs = 0.23; q.neck = 0.14; q.leg = 0.4; }
      if (has('arctic', 'fennec')) q.len = 0.85;
      if (has('thylacine')) { q.len = 1.05; q.hgt = 0.32; q.leg = 0.34; q.ear = 'point'; q.pointy = true; q.tail = 'tuft'; q.tl = 0.7; q.hs = 0.22; }
      if (has('fennec')) { q.len = 0.8; q.ear = 'big'; q.hs = 0.2; q.leg = 0.32; }
      if (has('wolf', 'dingo', 'jackal', 'coyote', 'dhole', 'wild-dog', 'painted')) { q.leg = 0.46; q.hgt = 0.34; q.tail = has('dhole', 'wolf') ? 'bushy' : 'tuft'; q.tl = 0.55; if (has('wild-dog', 'painted')) { q.ear = 'round'; q.spots = 'patch'; q.spotCol = a.c2; } }
      if (has('dire')) { q.len = 1.12; q.hgt = 0.4; q.leg = 0.4; q.th = 0.1; q.hs = 0.24; q.tl = 0.5; q.hump = 0.04; }
      if (has('fox')) { q.len = 0.9; q.hgt = 0.3; q.leg = 0.36; q.pointy = true; q.tail = 'bushy'; q.tl = 0.8; q.tailCol = a.c1; }
      if (has('raccoon')) { q.stripes = a.c2; q.stripeKind = 'zebra'; q.ear = 'round'; q.tail = 'bushy'; q.tl = 0.5; q.leg = 0.24; q.hgt = 0.4; q.panda = true; }
      if (has('dog') && !has('wild', 'prairie')) { q.ear = 'floppy'; q.pointy = false; }
      return q;
    }
    case 'camel': {
      const q = base({ len: 1, hgt: 0.42, leg: 0.62, th: 0.07, neck: 0.55, lean: 0.55, head: 'camel', hs: 0.17, hang: 0.5, tail: 'tuft', tl: 0.3, foot: 'cloven', ear: 'small', humps: 2, eatDrop: 0.95 });
      if (has('dromedary')) q.humps = 1;
      if (has('llama', 'alpaca', 'vicuna', 'guanaco')) { q.humps = 0; q.head = 'camel'; q.hs = 0.16; q.neck = 0.5; q.lean = 0.35; q.leg = 0.5; q.hgt = 0.36; q.len = 0.85; q.wool = !has('vicuna', 'guanaco'); q.ear = 'long'; q.tail = 'stub'; q.tl = 0.15; q.fluffy = has('alpaca', 'llama'); }
      return q;
    }
    case 'otter': {
      const q = base({ len: 1.15, hgt: 0.27, leg: 0.15, th: 0.1, neck: 0.03, head: 'otter', hs: 0.2, hang: 0.1, tail: 'rat', tl: 0.8, foot: 'paw', ear: 'small' });
      if (has('mongoose', 'meerkat', 'weasel', 'ferret', 'mink', 'stoat')) { q.len = 1.0; q.leg = 0.2; q.tail = 'whip'; q.hgt = 0.24; }
      if (has('badger')) { q.len = 0.9; q.hgt = 0.42; q.leg = 0.14; q.tail = 'stub'; q.head = 'bear'; q.hs = 0.2; q.panda = true; q.ear = 'round'; q.bodyCol = '#8a8a8e'; }
      if (has('skunk')) { q.tail = 'bushy'; q.tl = 0.85; q.panda = true; q.hgt = 0.34; q.len = 0.9; q.head = 'otter'; }
      if (has('otter') && !has('sea-otter')) { q.tail = 'short'; q.tl = 1.0; }
      if (has('sea-otter')) { q.len = 1.1; q.leg = 0.1; q.tail = 'stub'; q.tl = 0.25; }
      if (has('platypus')) { q.tail = 'beaver'; q.tl = 0.5; q.len = 1.0; q.leg = 0.1; }
      if (has('wolverine')) { q.tail = 'bushy'; q.tl = 0.5; q.len = 1.0; q.hgt = 0.34; q.leg = 0.2; }
      if (has('honey-badger')) { q.head = 'bear'; q.tail = 'stub'; q.len = 0.95; q.hgt = 0.34; q.leg = 0.14; q.hs = 0.2; q.ear = 'small'; }
      if (has('marten')) { q.tail = 'bushy'; q.tl = 0.8; q.len = 1.0; }
      return q;
    }
    case 'rodent':
    case 'marsupial': {
      const q = base({ len: 0.9, hgt: 0.42, leg: 0.2, th: 0.09, neck: 0.03, head: 'rodent', hs: 0.24, hang: 0.1, tail: 'rat', tl: 0.8, foot: 'paw', ear: 'round' });
      if (has('squirrel', 'chipmunk')) { q.tail = 'bushy'; q.tl = 1.0; q.hgt = 0.34; q.len = 0.8; q.leg = 0.22; if (has('chipmunk')) { q.stripes = a.c2; q.stripeKind = 'zebra'; q.tailCol = a.c1; } }
      if (has('beaver')) { q.tail = 'beaver'; q.tl = 0.5; q.hgt = 0.5; q.len = 0.95; q.leg = 0.14; }
      if (has('capybara')) { q.len = 1.1; q.hgt = 0.5; q.leg = 0.2; q.tail = 'none'; q.hs = 0.28; q.ear = 'small'; }
      if (has('porcupine')) { q.quills = true; q.tail = 'stub'; q.hgt = 0.5; q.len = 1.0; q.leg = 0.16; q.hs = 0.2; q.pointy = true; }
      if (has('hedgehog')) { q.quills = true; q.tail = 'none'; q.hgt = 0.5; q.len = 0.8; q.leg = 0.1; q.hs = 0.2; q.pointy = true; }
      if (has('rabbit', 'hare', 'bunny')) { q.ear = 'long'; q.tail = 'short'; q.hgt = 0.5; q.len = 0.8; q.leg = 0.24; q.tl = 0.18; }
      if (has('guinea', 'chinchilla', 'hamster', 'gerbil', 'vole', 'lemming', 'degu', 'agouti', 'paca', 'mara')) { q.tail = has('chinchilla') ? 'bushy' : 'none'; q.hgt = 0.5; q.len = 0.8; q.leg = 0.18; }
      if (has('mouse', 'rat', 'jerboa')) { q.tail = 'rat'; q.hgt = 0.36; q.len = 0.8; }
      if (has('pangolin', 'armadillo', 'anteater', 'aardvark')) { q.panda = has('armadillo'); q.pointy = true; q.tail = 'rat'; q.hgt = 0.5; q.leg = 0.16; q.hs = 0.2; }
      if (has('wombat', 'devil', 'quokka', 'opossum', 'numbat', 'bilby', 'bandicoot', 'possum', 'quoll')) { q.hgt = 0.5; q.len = 0.95; q.leg = 0.16; q.tail = has('devil', 'wombat') ? 'stub' : 'rat'; q.hs = 0.26; }
      if (has('raccoon')) { q.tail = 'bushy'; q.tl = 0.65; q.rings = '#2a2622'; q.leg = 0.22; q.hgt = 0.42; q.len = 0.95; q.hs = 0.24; q.ear = 'round'; q.pointy = false; }
      if (has('prairie-dog', 'marmot', 'groundhog', 'woodchuck')) { q.tail = 'stub'; q.hgt = 0.5; q.len = 0.8; }
      if (has('opossum')) { q.tail = 'rat'; q.tl = 0.9; }
      if (has('devil')) { q.leg = 0.2; q.hgt = 0.4; q.hs = 0.33; q.panda = true; q.ear = 'round'; q.tail = 'stub'; q.len = 0.95; }
      if (has('wombat', 'diprotodon')) { q.hgt = 0.56; if (has('diprotodon')) q.ear = 'small'; q.len = 1.05; q.hs = 0.24; q.ear = 'small'; q.head = 'bear'; q.leg = 0.07; q.th = 0.12; q.hang = 0.1; q.tail = 'none'; }
      return q;
    }
    default:
      return base({});
  }
}

// ---------- drawing ----------

function bodyPts(q: Q, L: number, cy: number): Pt[] {
  const hl = (q.len * L) / 2;
  const hh = (q.hgt * L) / 2;
  const hump = (q.hump ?? 0) * L;
  const slope = (q.slope ?? 0) * L;
  const sag = (q.belly ?? 0) * L;
  return [
    [-hl * 1.0, cy - hh * 0.15 + slope * 0.4],
    [-hl * 0.78, cy - hh * 0.8 + slope],
    [-hl * 0.2, cy - hh * 0.95 + slope * 0.3],
    [hl * 0.35, cy - hh * 1.0 - hump],
    [hl * 0.8, cy - hh * 0.7],
    [hl * 1.02, cy - hh * 0.1],
    [hl * 0.85, cy + hh * 0.6],
    [hl * 0.35, cy + hh * 0.95 + sag],
    [-hl * 0.2, cy + hh * 0.95 + sag],
    [-hl * 0.7, cy + hh * 0.7],
  ];
}

function legs(a: A, q: Q, L: number, cy: number, legH: number, ph: number, far: boolean): void {
  const { ctx } = a;
  const hl = (q.len * L) / 2;
  const th = q.th * L;
  const col0 = q.legCol ?? a.c1;
  const col = far ? shade(col0, 0.7) : col0;
  const stride = Math.min(q.leg * L * 0.42, hl * 0.5);
  const hipY = cy + (q.hgt * L) * 0.18;
  const spec: Array<[number, number, number]> = far
    ? [[hl * 0.52, Math.PI, 1], [-hl * 0.5, 0, -1]]
    : [[hl * 0.4, 0, 1], [-hl * 0.62, Math.PI, -1]];
  for (const [hx, off, bend] of spec) {
    const isFore = bend === 1;
    const s = a.walk ? Math.sin(ph + off) : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + off)) * q.leg * L * 0.24 : 0;
    const fx = hx + s * stride * (isFore ? 1 : 0.9);
    const fy = -lift;
    const hip: Pt = [hx, hipY - (isFore ? 0 : 0)];
    if (a.sleep) {
      // folded legs, lying
      oval(ctx, hx + (isFore ? hl * 0.18 : -hl * 0.05), -th * 0.55, isFore ? hl * 0.28 : hl * 0.25, th * 0.6, col);
      continue;
    }
    // haunch for the hind leg
    const isBig = q.foot === 'pad' || q.foot === 'toes';
    const w0 = th * (isFore ? 1.15 : 1.35);
    const mid = limb(ctx, hip, [fx, fy], (isFore ? 1 : -1) * (isBig ? th * 0.08 : legH * 0.14), w0, th * 0.85, col);
    if (a.has('okapi')) {
      // white bands on the lower legs
      for (const u of [0.45, 0.62, 0.78]) {
        const bx = lerp(mid[0], fx, (u - 0.5) * 2 > 0 ? (u - 0.5) * 2 : 0) + (u < 0.5 ? 0 : 0);
        const by = lerp(hip[1], fy, u);
        const px = u < 0.5 ? lerp(hip[0], mid[0], u * 2) : lerp(mid[0], fx, (u - 0.5) * 2);
        void bx;
        stroke(ctx, [[px - th * 0.55, by], [px + th * 0.55, by]], '#f4eee4', Math.max(1, th * 0.28), 'butt');
      }
    }
    foot(a, q, fx, fy, th, col);
  }
}

function foot(a: A, q: Q, x: number, y: number, th: number, col: string): void {
  const { ctx } = a;
  switch (q.foot) {
    case 'hoof': poly(ctx, [[x - th * 0.5, y - th * 0.7], [x + th * 0.5, y - th * 0.7], [x + th * 0.6, y], [x - th * 0.5, y]], '#2c2420'); break;
    case 'cloven': poly(ctx, [[x - th * 0.5, y - th * 0.6], [x + th * 0.5, y - th * 0.6], [x + th * 0.65, y], [x - th * 0.45, y]], '#3a2f2a'); break;
    case 'pad':
      oval(ctx, x + 0.5, y - th * 0.4, th * 0.62, th * 0.5, shade(col, 0.88));
      for (const dx of [-0.35, 0, 0.35]) oval(ctx, x + th * dx * 1.1, y - th * 0.25, th * 0.14, th * 0.16, '#d8d0c0');
      break;
    case 'toes':
      oval(ctx, x + 0.5, y - th * 0.35, th * 0.62, th * 0.42, shade(col, 0.88));
      for (const dx of [-0.35, 0, 0.35]) oval(ctx, x + th * dx * 1.1, y - th * 0.1, th * 0.14, th * 0.12, '#3b3530');
      break;
    default: oval(ctx, x + th * 0.25, y - th * 0.3, th * 0.78, th * 0.42, q.pad ?? shade(col, 0.95), 0, 'rgba(40,24,10,0.25)');
  }
}

/** Draws the clipped coat markings inside the body shape. */
function markings(a: A, q: Q, pts: Pt[], L: number, cy: number): void {
  const { ctx } = a;
  if (!q.stripes && !q.spots && !q.panda && !q.wool) return;
  ctx.save();
  ctx.beginPath();
  const n = pts.length;
  ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const nx = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + nx[0]) / 2, (p[1] + nx[1]) / 2);
  }
  ctx.closePath();
  ctx.clip();
  const hl = (q.len * L) / 2;
  const hh = (q.hgt * L) / 2;
  const col = q.stripes ?? q.spotCol ?? a.c2;
  if (q.stripes) {
    if (q.stripeKind === 'tiger') {
      for (let i = -5; i <= 5; i++) {
        const x = i * hl * 0.17;
        const w = L * 0.045 * (1 - Math.abs(i) * 0.06);
        poly(ctx, [[x - w, cy - hh * 1.2], [x + w, cy - hh * 1.2], [x + w * 0.4 + hl * 0.03, cy + hh * 0.2], [x - w * 0.6 + hl * 0.03, cy + hh * 0.2]], col);
        poly(ctx, [[x + hl * 0.03 - w * 0.5, cy + hh * 0.1], [x + hl * 0.03 + w * 0.3, cy + hh * 0.1], [x + hl * 0.03, cy + hh * 0.8]], col);
      }
    } else if (q.stripeKind === 'zebra') {
      for (let i = -6; i <= 6; i++) {
        if (a.has('quagga') && i < -1) continue;
        const x = i * hl * 0.15;
        const w = L * 0.032;
        poly(ctx, [[x - w, cy - hh * 1.2], [x + w, cy - hh * 1.2], [x + w * 0.5 + hl * 0.12, cy + hh * 1.2], [x - w * 0.5 + hl * 0.12, cy + hh * 1.2]], col);
      }
    } else {
      // okapi/ gazelle: a few dark bands over the rump, a flank stripe
      if (a.has('okapi')) for (let i = 0; i < 4; i++) stroke(ctx, [[-hl * (0.95 - i * 0.2), cy - hh * 0.2], [-hl * (0.85 - i * 0.2), cy + hh * 0.9]], col, L * 0.05);
      else if (a.has('wildebeest')) for (let i = 0; i < 5; i++) stroke(ctx, [[hl * (0.5 - i * 0.18), cy - hh * 0.7], [hl * (0.45 - i * 0.18), cy + hh * 0.1]], 'rgba(40,30,25,0.55)', L * 0.03);
      else stroke(ctx, [[-hl * 0.6, cy + hh * 0.15], [hl * 0.6, cy + hh * 0.1]], col, L * 0.05);
    }
  }
  if (q.spots) {
    const r = (u: number, v: number) => Math.sin(u * 12.9898 + v * 78.233) * 43758.5453 % 1;
    if (q.spots === 'giraffe') {
      for (let i = 0; i < 9; i++) {
        const x = -hl * 0.9 + (i % 5) * hl * 0.42 + (Math.floor(i / 5) % 2) * hl * 0.2;
        const y = cy - hh * 0.5 + Math.floor(i / 5) * hh * 0.8;
        blob(ctx, [[x - L * 0.06, y], [x - L * 0.03, y - L * 0.07], [x + L * 0.05, y - L * 0.06], [x + L * 0.07, y + L * 0.01], [x + L * 0.02, y + L * 0.07], [x - L * 0.05, y + L * 0.05]], col, false);
      }
    } else {
      const n = q.spots === 'rosette' ? 16 : q.spots === 'fawn' ? 14 : q.spots === 'patch' ? 4 : 14;
      for (let i = 0; i < n; i++) {
        const x = (Math.abs(r(i, 1)) - 0.5) * 2 * hl * 0.95;
        const y = cy + (Math.abs(r(i, 7)) - 0.55) * hh * 1.7;
        if (q.spots === 'rosette') {
          ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, L * 0.03);
          ctx.beginPath(); ctx.arc(x, y, L * 0.05, 0, 6.3); ctx.stroke();
          ball(ctx, x, y, L * 0.018, col, 0);
        } else if (q.spots === 'patch') oval(ctx, x, y, L * 0.14, L * 0.1, col, r(i, 3));
        else ball(ctx, x, y, Math.max(1, L * (q.spots === 'hyena' ? 0.05 : 0.035)), col, 0);
      }
    }
  }
  if (q.panda) {
    // dark shoulder band and rump patches
    if (a.has('panda')) { oval(ctx, hl * 0.5, cy + hh * 0.1, hl * 0.28, hh * 1.5, a.c2); }
    else if (a.has('tapir')) { oval(ctx, -hl * 0.4, cy, hl * 0.8, hh * 1.4, '#f4f2ea'); }
    else if (a.has('skunk')) { stroke(ctx, [[hl * 0.85, cy - hh * 0.9], [-hl * 0.2, cy - hh * 0.7], [-hl * 1.0, cy - hh * 0.2]], '#ffffff', hh * 0.7); stroke(ctx, [[hl * 0.4, cy - hh * 0.55], [-hl * 0.9, cy - hh * 0.05]], '#ffffff', hh * 0.45); }
    else if (a.has('armadillo')) { for (let i = -4; i <= 4; i++) stroke(ctx, [[i * hl * 0.2, cy - hh * 1.2], [i * hl * 0.2 - hl * 0.05, cy + hh * 0.5]], 'rgba(40,30,20,0.45)', Math.max(0.8, L * 0.025)); stroke(ctx, [[-hl, cy - hh * 0.2], [hl, cy - hh * 0.2]], 'rgba(255,255,255,0.18)', hh * 0.3); }
    else if (a.has('badger')) { /* face stripes drawn on the head */ }
    else if (a.has('devil')) { oval(ctx, hl * 0.35, cy + hh * 0.1, hl * 0.22, hh * 0.4, '#ffffff'); }
  }
  if (q.wool) {
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < 20; i++) ball(ctx, -hl * 0.9 + (i % 7) * hl * 0.3, cy - hh * 0.6 + Math.floor(i / 7) * hh * 0.7, L * 0.08, '#ffffff', 0);
  }
  ctx.restore();
}

function ears(a: A, q: Q, h: number, near: boolean): void {
  const { ctx } = a;
  const c = near ? a.c1 : shade(a.c1, 0.72);
  const inner = near ? '#f0a8a0' : '#c08078';
  const flick = Math.sin(a.t * 0.9 + a.seed * 6) > 0.97 ? 0.15 : 0;
  const dx = near ? 0 : 0.35 * h;
  switch (q.ear) {
    case 'point':
      poly(ctx, [[-0.7 * h + dx, -0.45 * h], [-0.4 * h + dx, -1.35 * h - flick * h], [0.05 * h + dx, -0.75 * h]], c);
      if (near) poly(ctx, [[-0.55 * h, -0.55 * h], [-0.4 * h, -1.05 * h], [-0.15 * h, -0.7 * h]], inner);
      break;
    case 'big':
      poly(ctx, [[-0.8 * h + dx, -0.4 * h], [-0.55 * h + dx, -1.8 * h - flick * h], [0.1 * h + dx, -0.7 * h]], c);
      if (near) poly(ctx, [[-0.6 * h, -0.55 * h], [-0.52 * h, -1.5 * h], [-0.15 * h, -0.75 * h]], inner);
      break;
    case 'long':
      oval(ctx, -0.35 * h + dx, -1.35 * h, 0.3 * h, 1.0 * h, c, -0.25 - flick);
      if (near) oval(ctx, -0.35 * h, -1.35 * h, 0.14 * h, 0.75 * h, inner, -0.25);
      break;
    case 'horse':
      poly(ctx, [[-0.5 * h + dx, -0.5 * h], [-0.45 * h + dx, -1.45 * h - flick * h], [-0.05 * h + dx, -0.7 * h]], c);
      break;
    case 'floppy':
      if (a.has('pig', 'hog', 'boar')) poly(ctx, [[-0.5 * h + dx, -0.6 * h], [0.05 * h + dx, -0.85 * h], [0.3 * h + dx, -0.2 * h]], c);
      else oval(ctx, -0.2 * h + dx * 0.5, 0.15 * h, 0.32 * h, 0.7 * h, shade(a.c1, near ? 0.7 : 0.55), 0.25);
      break;
    case 'round':
      ball(ctx, -0.55 * h + dx, -0.8 * h, 0.34 * h, c, 0);
      if (near) ball(ctx, -0.55 * h, -0.8 * h, 0.18 * h, inner, 0);
      break;
    case 'small':
      ball(ctx, -0.5 * h + dx, -0.8 * h, 0.22 * h, c, 0);
      break;
    case 'leaf': {
      // a leaf-shaped ear that points up and back (deer, antelope)
      const lx = -0.95 * h + dx * 0.9;
      oval(ctx, lx, -0.78 * h - flick * h, 0.78 * h, 0.27 * h, c, 0.5 - flick);
      if (near) oval(ctx, lx + 0.03 * h, -0.76 * h, 0.55 * h, 0.14 * h, mix(c, '#f6e6d6', 0.6), 0.5);
      break;
    }
    case 'side': {
      // sideways ear (cattle, sheep, goats)
      // (the head is tilted down, so the ear is turned back up to stick out sideways)
      const lx = -1.0 * h + dx * 0.7;
      const rot = 0.25 - Math.max(0, q.hang - 0.2) * 0.95;
      oval(ctx, lx, -0.35 * h, 0.5 * h, 0.22 * h, c, rot);
      if (near) oval(ctx, lx + 0.03 * h, -0.34 * h, 0.3 * h, 0.1 * h, mix(c, '#d09088', 0.45), rot);
      break;
    }
    default:
      break;
  }
}

/** A line that gets thinner along its length (a horn, a tine). */
function tapered(ctx: Ctx, pts: Pt[], w0: number, w1: number, col: string): void {
  const n = 18;
  const at = (u: number): Pt => {
    // quadratic-ish smooth interpolation through the points (Catmull-Rom)
    const f = u * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(f));
    const t = f - i;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c = (k: number) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
    return [c(0), c(1)];
  };
  let prev = at(0);
  for (let i = 1; i <= n; i++) {
    const u = i / n;
    const cur = at(u);
    taper(ctx, prev, cur, lerp(w0, w1, (i - 1) / n), lerp(w0, w1, u), col);
    prev = cur;
  }
}

function antlers(a: A, q: Q, h: number): void {
  const { ctx } = a;
  const col = '#d8c8a0';
  const far = '#b8a880';
  const w = Math.max(1.4, h * 0.2);
  const kind = q.antlerKind ?? 'branch';
  const big = a.has('red-deer', 'elk', 'moose', 'stag');
  const s = big ? 1.15 : 0.9;
  const one = (dx: number, c: string): void => {
    const X = (x: number) => (x + dx) * h;
    const Y = (y: number) => y * h;
    if (kind === 'palm') {
      const palm: Pt[] = [[X(-0.1), Y(-0.75)], [X(-0.75), Y(-1.2)], [X(-1.25), Y(-1.9)], [X(-1.0), Y(-2.3)], [X(-0.6), Y(-2.0)], [X(-0.3), Y(-2.5)], [X(0.05), Y(-2.1)], [X(0.25), Y(-2.5)], [X(0.35), Y(-1.7)], [X(0.15), Y(-1.1)]];
      blob(ctx, palm, c, false);
      for (const [x, y] of [[-1.3, -2.1], [-0.95, -2.5], [-0.55, -2.65]] as const) tapered(ctx, [[X(x + 0.2), Y(y + 0.3)], [X(x), Y(y)]], w, w * 0.4, c);
      return;
    }
    if (kind === 'fork') {
      tapered(ctx, [[X(-0.1), Y(-0.75)], [X(-0.15), Y(-1.3)], [X(-0.3), Y(-1.9)]], w, w * 0.45, c);
      tapered(ctx, [[X(-0.18), Y(-1.4)], [X(0.15), Y(-1.7)]], w * 0.8, w * 0.4, c);
      return;
    }
    // branched: main beam sweeping back, with tines
    tapered(ctx, [[X(-0.05), Y(-0.75)], [X(-0.35 * s), Y(-1.5 * s)], [X(-0.65 * s), Y(-2.2 * s)], [X(-0.55 * s), Y(-2.9 * s)]], w, w * 0.4, c);
    tapered(ctx, [[X(-0.2), Y(-1.1)], [X(0.25 * s), Y(-1.55 * s)]], w * 0.8, w * 0.35, c);
    tapered(ctx, [[X(-0.4 * s), Y(-1.7 * s)], [X(0.05 * s), Y(-2.2 * s)]], w * 0.75, w * 0.35, c);
    if (big) tapered(ctx, [[X(-0.62 * s), Y(-2.3 * s)], [X(-0.2 * s), Y(-2.8 * s)]], w * 0.7, w * 0.3, c);
  };
  one(0.3, far);
  one(0, col);
}

function horns(a: A, q: Q, h: number): void {
  const { ctx } = a;
  const w = Math.max(1.8, h * 0.3);
  const pale = a.has('wildebeest', 'cow', 'nguni', 'longhorn', 'highland') ? '#efe4c8' : '#e8dcc0';
  const dark = a.has('buffalo', 'wildebeest', 'gnu', 'takin', 'yak') ? '#7a6a58' : '#3e342c';
  const col = a.has('kudu', 'nyala', 'eland', 'gemsbok', 'oryx', 'sable', 'impala', 'springbok', 'blackbuck', 'saiga', 'pronghorn', 'ibex', 'markhor', 'tahr', 'sheep', 'bighorn', 'mouflon') ? '#cdb990' : q.horns === 'bison' || q.horns === 'crescent' || q.horns === 'boss' || q.horns === 'hook' ? dark : pale;
  const tip = shade(col, 0.55);
  const kind = q.horns;
  const draw = (dx: number, c: string): void => {
    const X = (x: number) => (x + dx) * h;
    const Y = (y: number) => y * h;
    const path = (pts: Array<[number, number]>, w0: number, w1: number, ridges = 0): void => {
      const P2 = pts.map(([x, y]) => [X(x), Y(y)] as Pt);
      tapered(ctx, P2, w0, w1, c);
      if (ridges && c === col) {
        const n = ridges;
        for (let i = 1; i <= n; i++) {
          const u = i / (n + 1);
          const f = u * (P2.length - 1);
          const k = Math.min(P2.length - 2, Math.floor(f));
          const t = f - k;
          const x = lerp(P2[k][0], P2[k + 1][0], t), y = lerp(P2[k][1], P2[k + 1][1], t);
          const wd = lerp(w0, w1, u) * 0.5;
          stroke(ctx, [[x - wd, y - wd * 0.3], [x + wd, y + wd * 0.3]], 'rgba(40,24,10,0.35)', 0.7);
        }
      }
    };
    switch (kind) {
      case 'bull': path([[-0.05, -0.65], [0.25, -0.85], [0.6, -1.05], [0.62, -1.6]], w * 1.1, w * 0.3); break;
      case 'longhorn': path([[-0.05, -0.65], [0.55, -0.85], [1.3, -0.8], [2.0, -1.25]], w * 1.2, w * 0.3); break;
      case 'bison': path([[0.0, -0.7], [0.4, -0.95], [0.55, -1.5]], w * 1.4, w * 0.35); break;
      case 'crescent': path([[-0.2, -0.65], [-0.9, -0.8], [-1.55, -0.55], [-1.75, -1.15]], w * 1.5, w * 0.3); break;
      case 'boss': ball(ctx, X(0.0), Y(-0.7), h * 0.38, c, 0); path([[-0.15, -0.6], [-0.9, -0.45], [-1.2, 0.1], [-0.95, -0.6], [-0.7, -1.0]], w * 1.6, w * 0.35); break;
      case 'hook': path([[0.05, -0.65], [-0.3, -0.7], [-0.55, -1.1], [-0.2, -1.45]], w * 1.2, w * 0.3); break;
      case 'curl': {
        const pts: Array<[number, number]> = [];
        for (let i = 0; i <= 14; i++) { const u = i / 14; const ang = -1.2 + u * 5.2; const r = 0.95 - u * 0.45; pts.push([-0.55 + Math.cos(ang) * r, -0.15 + Math.sin(ang) * r * 0.95]); }
        path(pts, w * 1.7, w * 0.4, 5);
        break;
      }
      case 'ibex': path([[-0.05, -0.7], [-0.6, -1.6], [-1.3, -2.5]], w * 0.9, w * 0.2, 6); break;
      case 'scimitar': path([[-0.05, -0.7], [-0.5, -1.5], [-1.05, -1.9], [-1.5, -1.8]], w * 1.55, w * 0.25, 6); break;
      case 'lyre': path([[-0.05, -0.7], [-0.42, -1.25], [-0.32, -1.95], [0.1, -2.4]], w * 0.95, w * 0.22, 6); break;
      case 'spiral': {
        const pts: Array<[number, number]> = [];
        for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([-0.05 - u * 0.75 + Math.sin(u * Math.PI * 4) * 0.38 * (1 - u * 0.4), -0.7 - u * 2.2]); }
        path(pts, w * 0.95, w * 0.25, 0);
        break;
      }
      case 'twist': {
        const pts: Array<[number, number]> = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([-0.05 - u * 0.55 + Math.sin(u * Math.PI * 3) * 0.2, -0.7 - u * 1.5]); }
        path(pts, w * 1.1, w * 0.3, 0);
        break;
      }
      case 'fork':
        path([[-0.1, -0.7], [-0.1, -1.55], [-0.4, -1.95]], w * 1.3, w * 0.3);
        path([[-0.1, -1.2], [0.28, -1.35]], w * 1.0, w * 0.3);
        break;
      case 'short': path([[-0.05, -0.7], [-0.15, -1.3]], w * 1.0, w * 0.35, 3); break;
      default: break;
    }
  };
  // the head is tilted down; turn the horns back up so they stand out from the skull
  const tilt = q.head === 'bovine' ? -q.hang * 0.55 : 0;
  const sc = kind === 'curl' ? 1.3 : kind === 'scimitar' && a.has('ibex', 'markhor') ? 1.3 : kind === 'crescent' || kind === 'boss' || kind === 'bison' || kind === 'hook' ? 1.25 : 1;
  ctx.save();
  ctx.rotate(tilt);
  ctx.scale(sc, sc);
  draw(0.32, shade(col, 0.8));
  draw(0, col);
  ctx.restore();
  if (kind === 'boss' || kind === 'crescent') void tip;
}

/** The head; origin at the middle of the skull, +x forward, `h` the head radius. */
function head(a: A, q: Q, h: number, mouth: number): void {
  const { ctx } = a;
  const { c1, belly } = a;
  const snout = q.muzzle ?? belly;
  switch (q.head) {
    case 'cat': {
      if (q.mane === 'lion') {
        const m = q.maneCol ?? a.c2;
        for (const [x, y, r] of [[-0.5, -0.5, 1.15], [-0.4, 0.5, 1.2], [-0.9, 0.0, 1.1], [-0.1, -0.9, 0.9], [0.0, 0.9, 0.95]] as const) ball(ctx, x * h, y * h, r * h, shade(m, 0.9), 0);
        for (const [x, y, r] of [[-0.6, -0.3, 0.9], [-0.5, 0.4, 0.95], [-0.1, 0.1, 0.9]] as const) ball(ctx, x * h, y * h, r * h, m, 0.05);
      }
      ears(a, { ...q, ear: q.mane ? 'round' : q.ear }, h, false);
      if (q.ruff) { poly(ctx, [[-0.5 * h, 0.2 * h], [0.1 * h, 0.9 * h], [0.5 * h, 1.15 * h], [0.8 * h, 0.7 * h]], a.light); poly(ctx, [[-0.9 * h, -0.2 * h], [-0.9 * h, 0.6 * h], [-0.2 * h, 1.2 * h], [0.4 * h, 1.1 * h]], a.light); }
      oval(ctx, 0, 0, h, h * 0.88, c1);
      oval(ctx, 0.72 * h, 0.3 * h, 0.52 * h, 0.38 * h, snout);
      // nose, mouth
      poly(ctx, [[1.0 * h, 0.0], [1.3 * h, 0.1 * h], [1.12 * h, 0.3 * h]], a.has('cheetah', 'leopard', 'jaguar', 'lion', 'tiger', 'cougar', 'puma', 'snow') ? '#c47a70' : '#e0958f');
      stroke(ctx, [[1.15 * h, 0.3 * h], [1.05 * h, 0.55 * h + mouth * h * 0.35], [0.7 * h, 0.55 * h + mouth * h * 0.35]], '#3a2218', Math.max(0.8, h * 0.07));
      if (mouth > 0.2) oval(ctx, 0.9 * h, 0.62 * h + mouth * h * 0.2, 0.25 * h, 0.12 * h, '#a8424a');
      if (a.has('smilodon')) {
        poly(ctx, [[0.82 * h, 0.4 * h], [0.98 * h, 0.4 * h], [0.9 * h, 1.45 * h + mouth * h * 0.3]], '#fbf6e4', 'rgba(0,0,0,0.25)');
        poly(ctx, [[0.62 * h, 0.42 * h], [0.76 * h, 0.42 * h], [0.7 * h, 1.2 * h + mouth * h * 0.3]], '#efe6cc');
      }
      // cheetah tear lines
      if (a.has('cheetah')) stroke(ctx, [[0.42 * h, -0.1 * h], [0.55 * h, 0.5 * h]], '#2a1c10', Math.max(1, h * 0.1));
      // forehead markings
      if (q.stripeKind === 'tiger') { for (const dx of [-0.2, 0.15, 0.45]) stroke(ctx, [[dx * h, -0.8 * h], [dx * h + 0.05 * h, -0.35 * h]], q.stripes ?? '#222', Math.max(1, h * 0.12)); stroke(ctx, [[-0.7 * h, -0.2 * h], [-0.3 * h, 0.1 * h]], q.stripes ?? '#222', Math.max(1, h * 0.1)); }
      if (q.spots) for (const [x, y] of [[-0.3, -0.5], [0.1, -0.6], [-0.5, -0.1], [0.0, -0.25]] as const) ball(ctx, x * h, y * h, Math.max(0.7, h * 0.08), q.spotCol ?? '#222', 0);
      catEye(a, 0.42 * h, -0.18 * h, Math.max(1.1, h * 0.17), a.has('snow', 'ice') ? '#9ed0e0' : '#e0b830');
      ears(a, { ...q, ear: q.mane ? 'round' : q.ear }, h, true);
      // whiskers
      if (h > 4) for (const dy of [-0.05, 0.12, 0.3]) stroke(ctx, [[0.95 * h, 0.35 * h], [1.55 * h, 0.2 * h + dy * h * 1.5]], 'rgba(255,255,255,0.85)', 0.7);
      break;
    }
    case 'dog': {
      const pointy = q.pointy || (q.ear === 'point' || q.ear === 'big');
      ears(a, q, h, false);
      oval(ctx, 0, 0, 0.88 * h, 0.82 * h, c1);
      // long muzzle
      const my = 0.28 * h;
      blob(ctx, [[0.3 * h, -0.2 * h], [1.2 * h, 0.0], [pointy ? 1.95 * h : 1.75 * h, my - 0.1 * h], [1.8 * h, my + 0.15 * h], [1.1 * h, 0.62 * h], [0.4 * h, 0.7 * h]], snout, false);
      if (a.has('hyena', 'raccoon', 'wolf-')) blob(ctx, [[1.0 * h, -0.05 * h], [1.9 * h, my - 0.1 * h], [1.7 * h, my + 0.15 * h], [1.0 * h, 0.4 * h]], shade(a.c2, 0.9), false);
      ball(ctx, (pointy ? 1.95 : 1.78) * h, my - 0.05 * h, Math.max(1, h * 0.17), '#1a1410', 0);
      stroke(ctx, [[1.7 * h, my + 0.15 * h], [1.2 * h, 0.55 * h + mouth * 0.3 * h], [0.75 * h, 0.5 * h + mouth * 0.3 * h]], '#3a2218', Math.max(0.7, h * 0.06));
      if (a.walk || mouth > 0.2) oval(ctx, 1.3 * h, 0.62 * h, 0.22 * h, 0.12 * h, '#e8707c');
      if (a.has('raccoon')) { oval(ctx, 0.45 * h, -0.1 * h, 0.4 * h, 0.22 * h, '#2a2420'); }
      eye(a, 0.5 * h, -0.12 * h, Math.max(1, h * 0.13));
      ears(a, q, h, true);
      break;
    }
    case 'bear': {
      ears(a, { ...q, ear: 'round' }, h * 0.95, false);
      oval(ctx, 0, 0, h, 0.92 * h, c1);
      if (q.polar) {
        oval(ctx, 0.9 * h, 0.2 * h, 0.8 * h, 0.4 * h, c1);
      }
      oval(ctx, 0.88 * h, 0.3 * h, q.polar ? 0.5 * h : 0.55 * h, 0.4 * h, a.has('panda') ? '#f4f0e6' : q.polar ? c1 : mix(c1, '#e8cfa0', 0.45));
      ball(ctx, 1.32 * h, 0.12 * h, h * 0.18, '#16100c', 0);
      stroke(ctx, [[1.3 * h, 0.3 * h], [1.15 * h, 0.58 * h + mouth * h * 0.25], [0.8 * h, 0.55 * h + mouth * h * 0.25]], '#2a1810', Math.max(0.8, h * 0.07));
      if (a.has('badger')) {
        // white face with two black stripes from the nose over the eyes to the ears
        oval(ctx, 0.5 * h, 0.1 * h, 0.95 * h, 0.75 * h, a.has('honey') ? '#f2eee4' : '#f4f2ea');
        if (a.has('honey')) { oval(ctx, 0.3 * h, 0.55 * h, 1.0 * h, 0.4 * h, a.c1); oval(ctx, 0.8 * h, 0.38 * h, 0.5 * h, 0.3 * h, a.c1); }
        else for (const s2 of [-1, 1]) curve(ctx, [[1.3 * h, 0.2 * h], [0.8 * h, (s2 < 0 ? -0.35 : 0.1) * h], [0.1 * h, (s2 < 0 ? -0.75 : -0.3) * h]], '#1c1c20', h * 0.28);
        ball(ctx, 1.32 * h, 0.12 * h, h * 0.18, '#16100c', 0);
      }
      if (a.has('panda')) { oval(ctx, 0.35 * h, -0.12 * h, 0.3 * h, 0.4 * h, a.c2, 0.5); ball(ctx, -0.55 * h, -0.8 * h, 0.34 * h, a.c2, 0); }
      eye(a, 0.42 * h, -0.14 * h, Math.max(1, h * 0.11), a.has('panda') ? '#fff' : '#1b1410');
      if (a.has('panda') && !a.blink) ball(ctx, 0.42 * h, -0.14 * h, Math.max(0.8, h * 0.08), '#111', 0);
      if (a.has('sun', 'sloth', 'spectacled')) { oval(ctx, 0.9 * h, 0.28 * h, 0.5 * h, 0.4 * h, a.has('sloth') ? '#d8c8a8' : '#e0b070'); if (a.has('spectacled')) { curve(ctx, [[0.2 * h, -0.2 * h], [0.5 * h, -0.45 * h], [0.9 * h, -0.2 * h]], '#f2ead0', h * 0.16); } }
      ears(a, { ...q, ear: 'round' }, h * 0.95, true);
      break;
    }
    case 'horse':
    case 'deer':
    case 'giraffe':
    case 'camel':
    case 'bovine': {
      if (q.head === 'horse' || q.head === 'deer' || q.head === 'bovine') {
        hoofHead(a, q, h, mouth);
        break;
      }
      const kind = q.head;
      const len = kind === 'camel' ? 1.55 : 1.5;
      const th = kind === 'camel' ? 0.52 : 0.55;
      ears(a, q, h, false);
      if (q.antlers) antlers(a, q, h);
      if (q.horns) horns(a, q, h);
      // skull + snout as a rotated long oval
      oval(ctx, 0.4 * h, 0.1 * h, len * h * 0.85, th * h, c1, 0.28);
      const mx = (0.4 + Math.cos(0.28) * len * 0.78) * h;
      const my = (0.1 + Math.sin(0.28) * len * 0.78) * h;
      const mz = q.muzzle ?? (kind === 'camel' ? mix(c1, '#fff', 0.2) : shade(c1, 0.8));
      oval(ctx, mx, my, h * 0.5, h * 0.4, mz, 0.28);
      ball(ctx, mx + h * 0.25, my - h * 0.05, Math.max(0.7, h * 0.07), '#1a1410', 0);
      if (kind === 'camel') {
        oval(ctx, mx - h * 0.1, my + h * 0.3, h * 0.45, h * 0.2, shade(c1, 0.85), 0.28);
        stroke(ctx, [[mx + h * 0.3, my + h * 0.2], [mx - h * 0.3, my + h * 0.35 + mouth * h * 0.2]], '#3a2218', Math.max(0.7, h * 0.07));
      } else stroke(ctx, [[mx + h * 0.4, my + h * 0.2], [mx - h * 0.35, my + h * 0.35 + mouth * h * 0.3]], '#3a2218', Math.max(0.7, h * 0.06));
      if (a.has('zebra', 'quagga')) for (const dx of [0, 0.4, 0.8]) stroke(ctx, [[dx * h, -0.35 * h], [(dx + 0.25) * h, 0.5 * h]], '#1a1612', Math.max(1, h * 0.12));
      if (a.has('okapi')) { stroke(ctx, [[mx - h * 0.3, my - h * 0.35], [mx + h * 0.2, my - h * 0.3]], '#f4eede', h * 0.12); }
      if (kind === 'giraffe') {
        // ossicones
        for (const dx of [-0.1, 0.35]) { stroke(ctx, [[dx * h, -0.45 * h], [(dx - 0.05) * h, -1.2 * h]], shade(c1, 0.8), Math.max(1.2, h * 0.18)); ball(ctx, (dx - 0.05) * h, -1.25 * h, Math.max(1.1, h * 0.15), '#4a3020', 0); }
        // spots on face
        if (!a.has('okapi')) for (const [x, y] of [[0.0, -0.1], [0.5, 0.2], [0.9, 0.35]] as const) ball(ctx, x * h, y * h, Math.max(0.7, h * 0.13), q.spotCol ?? '#7a4a1c', 0);
      }
      if (q.beard) poly(ctx, [[mx, my + h * 0.3], [mx - h * 0.15, my + h * 0.9], [mx - h * 0.35, my + h * 0.3]], '#e8e0cf');
      eye(a, 0.55 * h, -0.12 * h, Math.max(0.9, h * 0.13));
      if (kind === 'giraffe' && !a.blink) stroke(ctx, [[0.45 * h, -0.28 * h], [0.7 * h, -0.3 * h]], '#2a1c10', 0.7);
      ears(a, q, h, true);
      if (q.mane === 'zebra' || q.mane === 'horse') {
        for (let i = 0; i < 4; i++) poly(ctx, [[-0.5 * h + i * 0.12 * h, -0.5 * h], [-0.2 * h + i * 0.12 * h, -0.9 * h], [-0.1 * h + i * 0.12 * h, -0.5 * h]], q.maneCol ?? a.c2);
      }
      break;
    }
    case 'elephant': {
      // back ear, head, ear in front, trunk and tusks
      const earS = q.bigEar ? 1 : 0.62;
      const flap = Math.sin(a.t * 2.2 + a.seed * 5) * 0.06;
      oval(ctx, -0.25 * h, 0.2 * h, 0.7 * h * earS, 0.95 * h * earS, shade(c1, 0.7), -0.1);
      blob(ctx, [[-0.9 * h, -0.3 * h], [-0.4 * h, -1.0 * h], [0.5 * h, -1.05 * h], [0.95 * h, -0.4 * h], [0.95 * h, 0.5 * h], [0.5 * h, 1.0 * h], [-0.4 * h, 0.9 * h], [-0.95 * h, 0.2 * h]], c1, false);
      if (q.hump) { ball(ctx, 0.1 * h, -0.95 * h, 0.4 * h, c1, 0); ball(ctx, 0.55 * h, -0.9 * h, 0.35 * h, c1, 0); }
      // ear
      ctx.save();
      ctx.translate(-0.35 * h, -0.2 * h);
      ctx.rotate(flap);
      blob(ctx, [[0.0, -0.5 * h * earS], [-0.55 * h * earS, -0.7 * h * earS], [-0.95 * h * earS, -0.1 * h * earS], [-0.75 * h * earS, 0.7 * h * earS], [-0.2 * h * earS, 1.05 * h * earS], [0.25 * h * earS, 0.5 * h * earS], [0.3 * h * earS, -0.1 * h * earS]], shade(c1, 0.9), 'rgba(40,24,10,0.3)');
      blob(ctx, [[-0.1 * h * earS, -0.3 * h * earS], [-0.5 * h * earS, -0.35 * h * earS], [-0.7 * h * earS, 0.1 * h * earS], [-0.5 * h * earS, 0.6 * h * earS], [-0.15 * h * earS, 0.4 * h * earS]], mix(c1, '#e8b0a8', 0.35), false);
      ctx.restore();
      eye(a, 0.5 * h, -0.2 * h, Math.max(1, h * 0.1));
      // trunk: a long S-curve from the face to near the ground, tip curled forward
      const sway = a.eat ? 0 : Math.sin(a.t * 1.6 + a.seed * 4) * 0.2;
      const bx = 0.78 * h;
      const by = 0.12 * h;
      const reach = 2.7 * h;
      const pts: Pt[] = [];
      const N = 9;
      for (let i = 0; i <= N; i++) {
        const u = i / N;
        let x = bx + h * (0.12 * Math.sin(u * Math.PI) + 0.55 * u * u) + sway * h * u * u;
        let y = by + reach * u * (a.eat ? 0.8 : 1);
        if (a.eat) {
          // down, then forward along the ground, curling up at the end with a bunch of grass
          x += h * 1.6 * u * u * u;
          y -= h * 0.4 * u * u * u * u;
        } else if (u > 0.78) { x += h * 0.55 * ((u - 0.78) / 0.22) ** 2; y -= h * 0.15 * ((u - 0.78) / 0.22); }
        pts.push([x, y]);
      }
      for (let i = 0; i < N; i++) taper(ctx, pts[i], pts[i + 1], h * (0.66 - 0.4 * (i / N)), h * (0.66 - 0.4 * ((i + 1) / N)), c1);
      // a lighter underside and wrinkles
      for (let i = 1; i < N; i++) stroke(ctx, [[pts[i][0] - h * (0.26 - 0.02 * i), pts[i][1] + 0.4], [pts[i][0] + h * (0.2 - 0.015 * i), pts[i][1] - 0.3]], 'rgba(0,0,0,0.16)', 0.8);
      const tip = pts[N];
      ball(ctx, tip[0] + h * 0.1, tip[1], h * 0.17, shade(c1, 0.85), 0);
      if (a.eat) stroke(ctx, [[tip[0] + h * 0.1, tip[1]], [tip[0] + h * 0.15, tip[1] - h * 0.55]], '#5ea040', Math.max(1.2, h * 0.14));
      if (q.tusks) {
        const sc = q.bigEar ? 1 : 0.6;
        if (a.has('mammoth')) {
          tapered(ctx, [[0.55 * h, 0.5 * h], [0.9 * h, 1.45 * h], [1.7 * h, 1.95 * h], [2.5 * h, 1.45 * h], [2.65 * h, 0.7 * h]], Math.max(2, h * 0.28), Math.max(0.8, h * 0.07), '#f6efd8');
          blob(ctx, [[-0.5 * h, -1.0 * h], [0.2 * h, -1.5 * h], [0.9 * h, -1.1 * h], [0.5 * h, -0.8 * h]], shade(c1, 0.9), false);
          for (let i = 0; i < 4; i++) stroke(ctx, [[-0.4 * h + i * 0.35 * h, -0.8 * h], [-0.45 * h + i * 0.35 * h, -0.45 * h]], shade(c1, 0.72), Math.max(0.8, h * 0.08));
        } else if (a.has('mastodon')) {
          tapered(ctx, [[0.6 * h, 0.5 * h], [1.2 * h, 1.2 * h], [2.1 * h, 1.4 * h], [2.8 * h, 1.1 * h]], Math.max(2, h * 0.27), Math.max(0.8, h * 0.08), '#f6efd8');
        } else tapered(ctx, [[0.62 * h, 0.5 * h], [1.1 * h, 1.05 * h * sc + 0.2 * h], [1.75 * h * sc + 0.2 * h, 1.0 * h * sc + 0.3 * h], [2.1 * h * sc + 0.1 * h, 0.45 * h * sc + 0.5 * h]], Math.max(1.8, h * 0.26), Math.max(0.8, h * 0.07), '#f6efd8');
      }
      break;
    }
    case 'rhino': {
      ears(a, { ...q, ear: 'point' }, h * 0.6, false);
      blob(ctx, [[-0.7 * h, -0.6 * h], [0.2 * h, -0.8 * h], [1.3 * h, -0.2 * h], [2.0 * h, 0.2 * h], [2.0 * h, 0.7 * h], [1.2 * h, 0.9 * h], [0.0 * h, 0.95 * h], [-0.8 * h, 0.4 * h]], c1, false);
      oval(ctx, 1.75 * h, 0.5 * h, 0.4 * h, 0.35 * h, shade(c1, 0.85));
      if (a.has('white')) oval(ctx, 1.85 * h, 0.55 * h, 0.5 * h, 0.4 * h, shade(c1, 1.05));
      // horns
      const hornCol = '#d9d2c0';
      blob(ctx, [[1.2 * h, -0.1 * h], [1.95 * h, 0.05 * h], [1.85 * h, -0.6 * h], [1.62 * h, (a.has('woolly') ? -2.3 : -1.55) * h], [1.5 * h, -0.7 * h]], hornCol, 'rgba(0,0,0,0.25)');
      if (q.hornCount === 2) blob(ctx, [[0.55 * h, -0.5 * h], [1.15 * h, -0.4 * h], [1.0 * h, -0.9 * h], [0.85 * h, -1.2 * h], [0.7 * h, -0.8 * h]], shade(hornCol, 0.9), 'rgba(0,0,0,0.25)');
      if (a.has('indian')) for (const x of [0.3, 0.8, 1.3]) stroke(ctx, [[x * h, -0.5 * h], [(x - 0.1) * h, 0.6 * h]], 'rgba(0,0,0,0.2)', 1);
      stroke(ctx, [[1.95 * h, 0.7 * h], [1.3 * h, 0.75 * h + mouth * h * 0.2]], '#2a1c14', 0.9);
      ball(ctx, 1.9 * h, 0.3 * h, Math.max(0.7, h * 0.07), '#1a1410', 0);
      eye(a, 0.9 * h, 0.0, Math.max(1, h * 0.1));
      ears(a, { ...q, ear: 'point' }, h * 0.6, true);
      break;
    }
    case 'hippo': {
      ears(a, { ...q, ear: 'round' }, h * 0.4, false);
      // a big boxy head: a rounded skull, then a wide muzzle with nostrils on the top
      blob(ctx, [[-0.7 * h, -0.2 * h], [-0.2 * h, -0.7 * h], [0.7 * h, -0.8 * h], [1.3 * h, -0.65 * h], [2.2 * h, -0.62 * h], [2.55 * h, -0.3 * h], [2.6 * h, 0.5 * h], [2.1 * h, 1.0 * h], [0.5 * h, 1.0 * h], [-0.5 * h, 0.7 * h]], c1, false);
      blob(ctx, [[1.4 * h, -0.3 * h], [2.3 * h, -0.5 * h], [2.6 * h, 0.0], [2.6 * h, 0.55 * h], [2.1 * h, 0.95 * h], [1.4 * h, 0.7 * h]], mix(c1, '#e8a8b8', 0.45), false);
      // nostrils and the bumps of the eyes and ears
      for (const x of [2.15, 2.4]) { ball(ctx, x * h, -0.6 * h, h * 0.15, shade(c1, 0.8), 0); ball(ctx, x * h + 0.5, -0.6 * h, h * 0.07, '#2a1c20', 0); }
      ball(ctx, 0.9 * h, -0.8 * h, h * 0.25, shade(c1, 0.95), 0);
      eye(a, 0.95 * h, -0.8 * h, Math.max(1, h * 0.11));
      const o = mouth * h * 0.4;
      stroke(ctx, [[2.5 * h, 0.45 * h + o * 0.5], [1.7 * h, 0.7 * h + o], [1.2 * h, 0.55 * h + o * 0.6]], '#4a2a30', Math.max(0.9, h * 0.08));
      if (mouth > 0.3) { poly(ctx, [[2.45 * h, 0.5 * h], [1.6 * h, 0.7 * h], [2.0 * h, 0.65 * h + o]], '#8a3a48'); }
      for (const x of [2.15, 2.4]) poly(ctx, [[x * h, 0.6 * h + o * 0.7], [(x + 0.12) * h, 0.6 * h + o * 0.7], [(x + 0.06) * h, 0.85 * h + o * 0.7]], '#f8f4e6');
      ears(a, { ...q, ear: 'round' }, h * 0.4, true);
      break;
    }
    case 'pig': {
      ears(a, q, h, false);
      oval(ctx, 0, 0, 0.95 * h, 0.85 * h, c1);
      if (a.has('anteater', 'aardvark')) {
        // a long tube of a snout with a tiny mouth at the tip
        const ant = a.has('anteater');
        const sl = ant ? 3.1 : 2.1;
        const tip = ant ? 0.16 : 0.3;
        blob(ctx, [[0.2 * h, -0.5 * h], [sl * 0.5 * h, -0.34 * h], [sl * h, (0.05 - tip * 0.5) * h + 0.25 * h], [sl * h, (0.05 + tip) * h + 0.3 * h], [sl * 0.5 * h, 0.42 * h], [0.2 * h, 0.7 * h]], ant ? shade(c1, 1.08) : mix(c1, '#f0d0c0', 0.3), false);
        if (ant) { stroke(ctx, [[0.6 * h, 0.05 * h], [sl * 0.96 * h, 0.38 * h]], shade(c1, 0.7), Math.max(0.6, h * 0.05)); if (a.eat) stroke(ctx, [[sl * h, 0.42 * h], [(sl + 0.7) * h, 0.7 * h + Math.sin(a.t * 14) * h * 0.1]], '#e07a8a', Math.max(0.8, h * 0.1)); }
        else { oval(ctx, sl * h, 0.38 * h, 0.2 * h, 0.34 * h, '#ee94a2'); ball(ctx, sl * h + 0.5, 0.3 * h, h * 0.06, '#5a2a30', 0); ball(ctx, sl * h + 0.5, 0.5 * h, h * 0.06, '#5a2a30', 0); }
        eye(a, 0.5 * h, -0.12 * h, Math.max(1, h * 0.1));
        ears(a, q, h, true);
        break;
      }
      if (q.pointy) {
        // tapir: long soft snout
        oval(ctx, 0.9 * h, 0.2 * h, 0.9 * h, 0.5 * h, c1, 0.15);
        poly(ctx, [[1.7 * h, 0.0], [2.3 * h, 0.35 * h], [1.7 * h, 0.65 * h]], shade(c1, 0.9));
        ball(ctx, 2.2 * h, 0.35 * h, h * 0.12, '#1a1410', 0);
      } else {
        oval(ctx, 0.8 * h, 0.25 * h, 0.5 * h, 0.4 * h, shade(c1, 1.05));
        oval(ctx, 1.25 * h, 0.2 * h, 0.2 * h, 0.34 * h, a.has('warthog', 'boar', 'peccary') ? shade(c1, 0.7) : '#ee94a2');
        ball(ctx, 1.34 * h, 0.12 * h, h * 0.06, '#5a2a30', 0);
        ball(ctx, 1.34 * h, 0.3 * h, h * 0.06, '#5a2a30', 0);
      }
      if (q.tusks) { stroke(ctx, [[0.9 * h, 0.55 * h], [1.15 * h, 0.2 * h], [1.0 * h, -0.2 * h]], '#f4eedc', Math.max(1, h * 0.14)); }
      if (a.has('warthog')) { ball(ctx, 0.5 * h, 0.35 * h, h * 0.14, shade(c1, 0.8), 0); ball(ctx, 0.2 * h, 0.5 * h, h * 0.1, shade(c1, 0.8), 0); }
      stroke(ctx, [[1.05 * h, 0.55 * h], [0.6 * h, 0.55 * h + mouth * h * 0.25]], '#3a2018', Math.max(0.7, h * 0.06));
      eye(a, 0.45 * h, -0.15 * h, Math.max(1, h * 0.11));
      ears(a, q, h, true);
      break;
    }
    case 'rodent':
    case 'otter': {
      const isOtter = q.head === 'otter';
      ears(a, q, h, false);
      oval(ctx, 0, 0, 0.95 * h, 0.85 * h, c1);
      const sn = isOtter ? 0.5 : 0.7;
      blob(ctx, [[0.3 * h, -0.4 * h], [1.1 * h, -0.2 * h], [(q.pointy ? 2.0 : 1.5) * h, 0.15 * h], [1.35 * h, 0.55 * h], [0.5 * h, 0.8 * h]], a.has('otter', 'beaver', 'capybara') ? shade(c1, 1.1) : snoutCol(a), false);
      oval(ctx, 0.6 * h, 0.35 * h, sn * h, 0.35 * h, isOtter ? mix(c1, '#fff', 0.5) : mix(c1, '#fff', 0.3));
      ball(ctx, (q.pointy ? 1.95 : 1.42) * h, 0.1 * h, Math.max(0.9, h * 0.15), a.has('hedgehog', 'porcupine', 'pangolin') ? '#1a1410' : '#e48e98', 0);
      if (a.has('beaver', 'capybara', 'rat', 'mouse', 'squirrel', 'chipmunk', 'rabbit', 'hare', 'guinea', 'hamster')) poly(ctx, [[1.15 * h, 0.5 * h], [1.3 * h, 0.5 * h], [1.28 * h, 0.82 * h], [1.15 * h, 0.8 * h]], '#fffbe8');
      if (a.has('raccoon')) { oval(ctx, 0.5 * h, -0.08 * h, 0.5 * h, 0.2 * h, '#2a2622'); oval(ctx, 1.1 * h, 0.4 * h, 0.35 * h, 0.2 * h, '#f4f0e8'); }
      if (a.has('badger')) { oval(ctx, 0.3 * h, -0.5 * h, 0.9 * h, 0.16 * h, '#f4f2ea'); oval(ctx, 0.6 * h, 0.2 * h, 0.18 * h, 0.55 * h, '#1c1c20', 0.2); oval(ctx, 0.3 * h, 0.0, 0.16 * h, 0.45 * h, '#1c1c20', 0.1); }
      if (a.has('skunk')) poly(ctx, [[0.2 * h, -0.5 * h], [1.3 * h, 0.1 * h], [1.25 * h, 0.22 * h], [0.1 * h, -0.2 * h]], '#ffffff');
      if (a.has('opossum')) oval(ctx, 0.9 * h, 0.2 * h, 0.7 * h, 0.5 * h, '#f2eee6');
      eye(a, 0.55 * h, -0.1 * h, Math.max(1, h * 0.13));
      if (h > 4) for (const dy of [-0.1, 0.1, 0.3]) stroke(ctx, [[1.2 * h, 0.35 * h], [1.7 * h, 0.2 * h + dy * h]], 'rgba(255,255,255,0.8)', 0.6);
      ears(a, q, h, true);
      break;
    }
    default:
      break;
  }
}
/** Heads of the hoofed animals: horses, deer and antelope, cattle, sheep and goats. */
function hoofHead(a: A, q: Q, h: number, mouth: number): void {
  const { ctx } = a;
  const has = a.has;
  const kind = q.head;
  const c1 = a.c1;
  const moose = has('moose');
  const len = moose ? 1.95 : kind === 'bovine' ? 1.2 : kind === 'deer' ? (q.pointy ? 1.35 : 1.5) : 1.85;
  const tipR = moose ? 0.6 : q.pointy ? 0.55 : kind === 'bovine' ? 0.52 : kind === 'deer' ? 0.3 : 0.42;
  const noseCol = has('cow', 'nguni', 'longhorn') ? '#f0a8a0' : '#241a16';
  const mz = q.muzzle ?? shade(c1, 0.85);
  ears(a, q, h, false);
  if (q.antlers) antlers(a, q, h);
  if (q.horns) horns(a, q, h);
  // the head: skull, long face, muzzle, jaw
  const pts: Array<[number, number]> = [[-0.7, 0.05], [-0.5, -0.68], [0.15, -0.88], [len * 0.5, -0.5 - (moose ? 0.1 : 0)], [len * 0.95, -0.1 - tipR * 0.3], [len * 1.06, 0.1 + tipR * 0.3], [len * 0.86, 0.38 + tipR * 0.6 + mouth * 0.1], [len * 0.35, 0.62], [-0.2, 0.92], [-0.65, 0.66]];
  blob(ctx, pts.map(([x, y]) => [x * h, y * h] as Pt), c1, false);
  // lighter muzzle and dark nose
  oval(ctx, len * 0.88 * h, (0.14 + tipR * 0.2) * h, (0.3 + tipR * 0.45) * h, (0.18 + tipR * 0.62) * h, mz, 0.05);
  ball(ctx, len * 1.0 * h, (0.0 + tipR * 0.12) * h, Math.max(0.7, h * (0.1 + tipR * 0.18)), noseCol, 0);
  if (kind === 'bovine' || moose) ball(ctx, len * 0.93 * h, (0.1 - tipR * 0.12) * h, Math.max(0.5, h * 0.05), 'rgba(0,0,0,0.5)', 0);
  // face markings
  if (has('springbok')) { oval(ctx, len * 0.5 * h, 0.05 * h, len * 0.6 * h, 0.5 * h, '#f6efe0', 0.1); stroke(ctx, [[0.3 * h, -0.05 * h], [len * 0.8 * h, 0.35 * h]], '#6a3a1c', Math.max(1, h * 0.18)); }
  if (has('impala')) { stroke(ctx, [[len * 0.35 * h, -0.5 * h], [len * 0.9 * h, 0.0]], '#2a1c10', Math.max(1, h * 0.16)); }
  if (has('gemsbok')) { oval(ctx, len * 0.5 * h, 0.05 * h, len * 0.6 * h, 0.55 * h, '#f4efe4', 0.1); stroke(ctx, [[0.2 * h, 0.0], [len * 0.6 * h, 0.55 * h]], '#2a2420', Math.max(1.2, h * 0.22)); stroke(ctx, [[0.2 * h, -0.5 * h], [len * 0.95 * h, -0.15 * h]], '#2a2420', Math.max(1, h * 0.18)); ball(ctx, len * 1.0 * h, 0.05 * h, h * 0.2, '#2a2420', 0); }
  if (has('sable')) { for (const [x1, y1, x2, y2] of [[0.3, -0.25, len * 0.85, -0.05], [0.4, 0.15, len * 0.7, 0.3]] as const) stroke(ctx, [[x1 * h, y1 * h], [x2 * h, y2 * h]], '#f6f2e6', Math.max(1, h * 0.16)); }
  if (has('kudu', 'nyala')) { stroke(ctx, [[0.5 * h, -0.5 * h], [0.25 * h, -0.1 * h], [0.5 * h, 0.2 * h]], '#f6f2e6', Math.max(0.8, h * 0.1)); }
  if (has('wildebeest')) { poly(ctx, [[len * 0.4 * h, 0.5 * h], [len * 0.55 * h, 1.2 * h], [len * 0.2 * h, 0.8 * h]], '#2a2420'); oval(ctx, len * 0.5 * h, 0.0, len * 0.55 * h, 0.55 * h, shade(c1, 0.55), 0.1); }
  if (q.stripeKind === 'zebra') for (const dx of [0, 0.4, 0.8]) stroke(ctx, [[dx * h, -0.5 * h], [(dx + 0.25) * h, 0.4 * h]], '#1a1612', Math.max(1, h * 0.12));
  if (has('cow') && q.spots === 'patch') oval(ctx, len * 0.45 * h, -0.2 * h, len * 0.5 * h, 0.22 * h, '#f6f2ea', 0.15);
  if (has('longhorn', 'nguni') && q.spots === 'patch') oval(ctx, len * 0.4 * h, -0.2 * h, len * 0.4 * h, 0.2 * h, a.c2, 0.15);
  if (has('mountain-goat')) oval(ctx, len * 0.5 * h, 0.1 * h, len * 0.55 * h, 0.5 * h, '#f4efe4', 0.1);
  if (q.mane === 'bison' && kind === 'bovine' && !has('wildebeest')) {
    // a shaggy forehead and beard
    for (const [x, y, r] of [[0.1, -0.7, 0.42], [0.45, -0.45, 0.34], [0.35, 0.65, 0.3]] as const) ball(ctx, x * h, y * h, r * h, shade(q.maneCol ?? c1, 0.95), 0);
  }
  if (q.mane === 'short' && has('markhor', 'nyala')) poly(ctx, [[0.2 * h, 0.6 * h], [0.0, 1.7 * h], [-0.5 * h, 0.9 * h]], q.maneCol ?? '#f4efe4');
  if (q.beard) poly(ctx, [[len * 0.5 * h, 0.55 * h], [len * 0.4 * h, 1.3 * h], [len * 0.2 * h, 0.7 * h]], has('wildebeest') ? '#2a2420' : '#ece4d2');
  if (moose) poly(ctx, [[len * 0.3 * h, 0.7 * h], [len * 0.25 * h, 1.5 * h], [-0.1 * h, 1.0 * h]], shade(c1, 0.85));
  if (q.horns === undefined && has('sheep', 'dorper') && q.wool) for (const [x, y] of [[-0.2, -0.8], [0.2, -0.85], [0.6, -0.7], [-0.5, -0.5]] as const) ball(ctx, x * h, y * h, h * 0.4, '#f4f0e8', 0);
  if (kind === 'horse' && !a.has('zebra', 'przewalski', 'donkey')) { /* forelock */ poly(ctx, [[-0.1 * h, -0.85 * h], [0.5 * h, -0.8 * h], [0.4 * h, -0.2 * h]], q.maneCol ?? a.c2); }
  // eye, mouth
  eye(a, 0.42 * h, -0.2 * h, Math.max(0.9, h * 0.13));
  stroke(ctx, [[len * 0.92 * h, (0.3 + tipR * 0.55) * h], [len * 0.35 * h, 0.6 * h + mouth * h * 0.3]], '#3a2218', Math.max(0.6, h * 0.05));
  ears(a, q, h, true);
  if (q.mane === 'zebra' || q.mane === 'horse') {
    for (let i = 0; i < 4; i++) poly(ctx, [[-0.5 * h + i * 0.12 * h, -0.5 * h], [-0.2 * h + i * 0.12 * h, -0.9 * h], [-0.1 * h + i * 0.12 * h, -0.5 * h]], q.maneCol ?? a.c2);
  }
}

function snoutCol(a: A): string {
  return mix(a.c1, '#e8d8b8', 0.35);
}

// ---------- the whole animal ----------

export function quad(a: A, shape: string): void {
  const { ctx } = a;
  const q = qFor(shape, a);
  const L = a.L * (q.big ? 1.15 : 1);
  const ph = stepPhase(a);
  const hl = (q.len * L) / 2;
  const legPx = a.sleep ? q.th * L * 1.0 : q.leg * L;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * L * 0.025 : Math.sin(a.t * 1.6 + a.seed * 6) * L * 0.004;
  const breath = a.sleep ? Math.sin(a.t * 1.4) * L * 0.008 : 0;
  const cy = -(legPx + (q.hgt * L) / 2) - bob + breath;
  groundShadow(a, hl * 1.15 + (q.tusks ? 0 : 0));

  // tail first (behind the body)
  tail(a, q, L, cy);
  // far legs
  legs(a, q, L, cy, legPx, ph, true);
  // body
  const pts = bodyPts(q, L, cy);
  if (q.fluffy || q.wool) for (const p of pts) ball(ctx, p[0], p[1], L * 0.045, q.wool ? '#f2eee6' : a.c1, 0);
  if (q.humps) {
    const hh0 = (q.hgt * L) / 2;
    const xs = q.humps === 1 ? [-hl * 0.08] : [-hl * 0.38, hl * 0.2];
    for (const x of xs) {
      const top = cy - hh0 * 1.0 - L * 0.2;
      blob(ctx, [[x - L * 0.2, cy - hh0 * 0.7], [x - L * 0.13, top + L * 0.05], [x, top], [x + L * 0.13, top + L * 0.05], [x + L * 0.2, cy - hh0 * 0.7]], a.c1, false);
      if (q.humps === 2) ball(ctx, x, top + L * 0.05, L * 0.04, mix(a.c1, '#ffffff', 0.2), 0);
    }
  }
  blob(ctx, pts, a.c1, false);
  // belly shade/light
  oval(ctx, hl * 0.05, cy + (q.hgt * L) * 0.32, hl * 0.78, (q.hgt * L) * 0.2, shade(a.c1, 0.9), 0);
  if (!q.stripes && !q.spots && !q.wool && !q.panda && !q.polar) oval(ctx, hl * 0.05, cy + (q.hgt * L) * 0.36, hl * 0.72, (q.hgt * L) * 0.14, a.belly, 0);
  markings(a, q, pts, L, cy);
  if (a.has('mammoth', 'woolly', 'dire')) {
    const hh = (q.hgt * L) / 2;
    const fur = shade(a.c1, 0.78);
    for (let i = 0; i < 6; i++) { const fx = -hl * 0.7 + i * hl * 0.26; stroke(ctx, [[fx, cy - hh * 0.55], [fx - 1.4, cy - hh * 0.05]], fur, Math.max(0.8, L * 0.018)); }
    // a shaggy fringe hanging from the belly
    if (!a.has('dire')) for (let i = 0; i < 10; i++) { const fx = -hl * 0.8 + i * hl * 0.17; poly(ctx, [[fx - hl * 0.07, cy + hh * 0.85], [fx - 1, cy + hh * 0.85 + L * (0.1 + (i % 3) * 0.03)], [fx + hl * 0.07, cy + hh * 0.85]], shade(a.c1, 0.86)); }
  }
  if (a.has('thylacine')) { const hh = (q.hgt * L) / 2; for (let i = 0; i < 7; i++) { const fx = -hl * 0.75 + i * hl * 0.13; poly(ctx, [[fx - 1, cy - hh * 0.95], [fx + 1, cy - hh * 0.95], [fx + 1.8, cy - hh * 0.05], [fx + 0.3, cy - hh * 0.05]], shade(a.c1, 0.42)); } }
  // haunch hint
  oval(ctx, -hl * 0.45, cy + (q.hgt * L) * 0.1, hl * 0.32, (q.hgt * L) * 0.36, shade(a.c1, 0.94), 0);
  if (q.mane === 'bison') mantle(a, q, L, cy, hl);
  if (a.has('yak', 'musk', 'highland')) skirt(a, q, L, cy, hl, legPx);
  if (q.quills) quills(a, q, L, cy);
  if (a.has('anteater')) {
    const hh2 = (q.hgt * L) / 2;
    blob(ctx, [[hl * 0.92, cy + hh2 * 0.2], [hl * 0.62, cy - hh2 * 0.95], [hl * 0.12, cy - hh2 * 0.8], [hl * 0.35, cy], [hl * 0.5, cy + hh2 * 0.7]], '#f2ede0', false);
    blob(ctx, [[hl * 0.84, cy + hh2 * 0.15], [hl * 0.6, cy - hh2 * 0.8], [hl * 0.2, cy - hh2 * 0.72], [hl * 0.4, cy], [hl * 0.5, cy + hh2 * 0.5]], '#26221e', false);
  }
  // neck / head
  neckAndHead(a, q, L, cy, hl, ph);
  // near legs over the body; head drawn after so it can overlap them while eating
  // (the head is drawn inside neckAndHead before legs for simplicity of occlusion)
  legs(a, q, L, cy, legPx, ph, false);
  if (a.sleep) zzz(a, hl * 0.9 + q.hs * L, cy - q.hgt * L * 0.6, Math.max(2, L * 0.08));
}

/** The shaggy dark cape over the shoulders of a bison, gaur or takin. */
function mantle(a: A, q: Q, L: number, cy: number, hl: number): void {
  const { ctx } = a;
  const hh = (q.hgt * L) / 2;
  const hump = (q.hump ?? 0) * L;
  const col = q.maneCol ?? shade(a.c1, 0.8);
  const pts: Pt[] = [[-hl * 0.12, cy - hh * 0.9 - hump * 0.3], [hl * 0.25, cy - hh * 1.02 - hump * 1.1], [hl * 0.68, cy - hh * 0.95 - hump * 0.8], [hl * 1.02, cy - hh * 0.25], [hl * 1.0, cy + hh * 0.8], [hl * 0.62, cy + hh * 1.05], [hl * 0.12, cy + hh * 0.7], [-hl * 0.05, cy + hh * 0.05]];
  blob(ctx, pts, col, false);
  for (let i = 0; i < 5; i++) {
    const x = hl * (0.15 + i * 0.19);
    poly(ctx, [[x - L * 0.04, cy + hh * (0.78 + 0.04 * i)], [x + L * 0.04, cy + hh * (0.8 + 0.04 * i)], [x, cy + hh * (1.2 + (i % 2) * 0.12)]], col);
  }
  // darker fur flecks
  for (let i = 0; i < 6; i++) stroke(ctx, [[hl * (0.2 + i * 0.13), cy - hh * 0.5], [hl * (0.17 + i * 0.13), cy + hh * 0.2]], shade(col, 0.75), Math.max(0.8, L * 0.02));
}

/** Long hair hanging from the belly (yak, musk ox, Highland cow). */
function skirt(a: A, q: Q, L: number, cy: number, hl: number, legPx: number): void {
  const { ctx } = a;
  const hh = (q.hgt * L) / 2;
  const drop = Math.min(legPx * 0.7, L * 0.22);
  const col = shade(q.wool ? '#d8d0c0' : a.c1, 0.92);
  const bot = cy + hh * 0.95;
  const pts: Pt[] = [[-hl * 0.75, bot - hh * 0.3]];
  const n = 9;
  for (let i = 0; i <= n; i++) pts.push([-hl * 0.78 + (i / n) * hl * 1.6, bot + drop * (i % 2 ? 1 : 0.55)]);
  pts.push([hl * 0.85, bot - hh * 0.3]);
  poly(ctx, pts, col);
}

function quills(a: A, q: Q, L: number, cy: number): void {
  const { ctx } = a;
  const hl = (q.len * L) / 2;
  const hh = (q.hgt * L) / 2;
  const n = a.has('hedgehog') ? 14 : 11;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const x = -hl * 0.85 + u * hl * 1.5;
    const y = cy - hh * (0.75 + Math.sin(u * Math.PI) * 0.2);
    const len = L * (a.has('hedgehog') ? 0.14 : 0.3);
    stroke(ctx, [[x, y + hh * 0.15], [x - len * 0.7, y - len * (0.4 + Math.sin(u * Math.PI) * 0.35)]], i % 2 ? '#2a2018' : '#e8dcc0', Math.max(1, L * 0.04));
  }
  if (a.has('porcupine')) for (let i = 0; i < 6; i++) stroke(ctx, [[-hl * 0.7 + i * hl * 0.2, cy - hh * 0.2], [-hl * 1.1 + i * hl * 0.2, cy - hh * 1.5]], '#2a2018', 1);
}

function tail(a: A, q: Q, L: number, cy: number): void {
  const { ctx } = a;
  if (q.tail === 'none') return;
  const hl = (q.len * L) / 2;
  const sw = Math.sin(a.t * (a.walk ? 7 : 2.2) + a.seed * 9);
  const bx = -hl * 0.96;
  const by = cy - (q.hgt * L) * 0.28 + (q.slope ?? 0) * L * 0.5;
  const tl = q.tl * L;
  const col = q.tailCol ?? a.c1;
  switch (q.tail) {
    case 'whip':
      curve(ctx, [[bx, by], [bx - tl * 0.4, by + tl * 0.15], [bx - tl * 0.6, by - tl * 0.15 + sw * 2], [bx - tl * 0.5, by - tl * 0.5 + sw * 3]], col, Math.max(2.2, L * 0.075));
      if (q.stripeKind === 'tiger') for (const u of [0.35, 0.6, 0.85]) ball(ctx, bx - tl * (0.2 + u * 0.35), by - tl * (u - 0.3) * 0.5, L * 0.03, q.stripes ?? '#222', 0);
      if (a.has('cheetah', 'leopard')) ball(ctx, bx - tl * 0.45, by - tl * 0.55 + sw * 3, L * 0.035, '#2a2018', 0);
      break;
    case 'tuft': {
      const ex = bx - tl * 0.08 + sw * 1.2;
      const ey = by + tl * 0.85;
      curve(ctx, [[bx, by], [bx - tl * 0.12, by + tl * 0.45], [bx - tl * 0.08 + sw * 1.2, ey]], shade(col, 0.85), Math.max(1.6, L * 0.05));
      ball(ctx, ex, ey + L * 0.03, Math.max(1.6, L * 0.05), q.tailCol ? q.tailCol : (q.maneCol ?? '#2a2018'), 0);
      break;
    }
    case 'horse':
      blob(ctx, [[bx, by], [bx - tl * 0.35, by + tl * 0.15], [bx - tl * 0.35 + sw * 2, by + tl * 0.95], [bx - tl * 0.1, by + tl * 0.9], [bx + 1, by + tl * 0.25]], q.tailCol ?? a.c2, false);
      break;
    case 'bushy': {
      const wag = sw * 2;
      blob(ctx, [[bx + 2, by], [bx - tl * 0.3, by - tl * 0.1 + wag * 0.3], [bx - tl * 0.8, by + tl * 0.1 + wag], [bx - tl * 0.9, by + tl * 0.35 + wag], [bx - tl * 0.5, by + tl * 0.4], [bx, by + tl * 0.15]], col, false);
      if (!q.tailCol || q.tailCol === a.c1) poly(ctx, [[bx - tl * 0.78, by + tl * 0.2 + wag], [bx - tl * 0.9, by + tl * 0.35 + wag], [bx - tl * 0.68, by + tl * 0.3 + wag * 0.5]], a.has('fox') ? '#fff' : shade(a.c1, 0.5));
      if (q.rings) for (const u of [0.25, 0.45, 0.65, 0.85]) stroke(ctx, [[bx - tl * u, by - tl * 0.05 + wag * u], [bx - tl * u + 1, by + tl * 0.33 + wag * u]], q.rings, Math.max(1.2, L * 0.05));
      if (q.stripes && q.stripeKind === 'zebra') for (const u of [0.3, 0.55, 0.8]) stroke(ctx, [[bx - tl * u, by - tl * 0.05 + wag * u], [bx - tl * u + 1, by + tl * 0.3 + wag * u]], q.stripes, Math.max(1, L * 0.04));
      break;
    }
    case 'curl':
      curve(ctx, [[bx, by], [bx - tl * 0.5, by - tl * 0.2], [bx - tl * 0.4, by - tl * 0.7], [bx - tl * 0.8, by - tl * 0.6]], shade(a.c1, 0.85), Math.max(1.4, L * 0.04));
      break;
    case 'rat':
      curve(ctx, [[bx, by + 1], [bx - tl * 0.4, by + tl * 0.3 + sw], [bx - tl * 0.8, by + tl * 0.15 - sw], [bx - tl, by + tl * 0.45]], mix(a.c1, '#e8b8b0', 0.4), Math.max(1.1, L * 0.035));
      break;
    case 'beaver':
      oval(ctx, bx - tl * 0.45, by + tl * 0.35, tl * 0.5, tl * 0.2, '#4a3828', 0.5);
      break;
    case 'stub':
      ball(ctx, bx - 1, by, Math.max(1.4, L * 0.05), shade(a.c1, 0.9), 0);
      break;
    default:
      ball(ctx, bx - 1, by + 1, Math.max(1.6, L * 0.05), shade(a.c1, 0.9), 0);
  }
}

function neckAndHead(a: A, q: Q, L: number, cy: number, hl: number, ph: number): void {
  const { ctx } = a;
  const h = q.hs * L;
  // eating factor with a chewing wobble
  const e = a.eat ? smooth(clamp((a.t % 6) / 0.5, 0, 1)) * (0.8 + 0.2 * Math.abs(Math.sin(a.t * 3))) : 0;
  const slp = a.sleep ? 1 : 0;
  const base: Pt = [hl * 0.62 + (q.slope ? 0 : 0), cy - (q.hgt * L) * 0.2 - (q.hump ?? 0) * L * 0.5];
  const N = q.neck * L;
  const idleTop: Pt = [base[0] + Math.sin(q.lean) * N + h * 0.45, base[1] - Math.cos(q.lean) * N - (q.neck < 0.1 ? 0 : 0) - h * 0.15];
  // short necks: the head sits at the shoulder, a little below the back
  if (q.neck < 0.1) idleTop[1] = base[1] + (q.hgt * L) * 0.12;
  let H: Pt = idleTop;
  const sway = a.walk ? Math.sin(ph * 2) * L * 0.012 : Math.sin(a.t * 1.1 + a.seed * 3) * L * 0.006;
  H = [H[0] + (a.walk ? Math.sin(ph) * L * 0.01 : 0), H[1] + sway];
  let ang = q.hang;
  if (a.eat) {
    const gx = hl * (q.trunk ? 1.25 : 1.05) + h * (q.head === 'elephant' ? 0.9 : 1.0);
    const ground = -h * (q.head === 'elephant' ? 0.9 : q.head === 'hippo' || q.head === 'rhino' ? 0.55 : 0.8);
    const gy = lerp(H[1], ground, q.eatDrop);
    H = [lerp(H[0], gx + (q.lean < 0.7 ? 0 : 0), e), lerp(H[1], gy, e)];
    ang = lerp(q.hang, q.head === 'cat' || q.head === 'bear' || q.head === 'dog' ? 0.85 : 1.05, e * (q.eatDrop > 0.4 ? 1 : 0.5));
    if (q.head === 'elephant') ang = lerp(q.hang, 0.35, e);
  } else if (a.sleep) {
    const gx = hl * 0.95 + h * 0.5;
    H = [gx, -h * 0.65];
    ang = 0.15;
  }
  void slp;
  // neck as a thick taper
  if (q.neck >= 0.1 || a.eat || a.sleep) {
    const nw0 = Math.max(h * 1.2, q.hgt * L * 0.5);
    const nw1 = q.head === 'giraffe' ? h * 0.75 : q.head === 'elephant' ? h * 1.3 : h * 1.0;
    const nb: Pt = [base[0] - L * 0.04, base[1] + (q.hgt * L) * 0.12];
    if (q.head === 'giraffe' || q.head === 'camel' || q.head === 'horse' || q.head === 'deer') {
      const wide = q.head === 'giraffe' ? 0.8 : 1;
      // slightly curved neck: draw from the base to the head with a middle control
      const mid: Pt = [(nb[0] + H[0]) / 2 - (q.head === 'camel' ? L * 0.06 : -L * 0.01), (nb[1] + H[1]) / 2];
      taper(ctx, nb, mid, nw0 * wide, (nw0 + nw1) / 2 * wide, a.c1);
      taper(ctx, mid, [H[0] - h * 0.25, H[1] + h * 0.15], (nw0 + nw1) / 2 * wide, nw1 * wide, a.c1);
      // mane along the back of the neck
      if (q.mane) maneAlong(a, q, nb, H, h);
      if (q.spots === 'giraffe') for (let i = 1; i < 5; i++) { const u = i / 5; ball(ctx, lerp(nb[0], H[0], u) - h * 0.15, lerp(nb[1], H[1], u), Math.max(1.1, h * 0.2), a.c2, 0); }
      if (a.has('zebra', 'quagga')) for (let i = 1; i < 5; i++) { const u = i / 5; stroke(ctx, [[lerp(nb[0], H[0], u) - h * 0.4, lerp(nb[1], H[1], u) + h * 0.2], [lerp(nb[0], H[0], u) + h * 0.4, lerp(nb[1], H[1], u) - h * 0.1]], '#1a1612', Math.max(1, h * 0.16)); }
      if (q.fluffy) for (let i = 0; i < 4; i++) ball(ctx, lerp(nb[0], H[0], i / 3) + h * 0.2, lerp(nb[1], H[1], i / 3) + h * 0.5, h * 0.6, '#f4f0e8', 0);
    } else {
      taper(ctx, nb, [H[0] - h * 0.2, H[1]], nw0, nw1, a.c1);
      if (q.mane === 'lion') for (let i = 0; i < 4; i++) ball(ctx, base[0] - L * 0.02 + i * h * 0.2, base[1] + L * 0.02 * i, h * 1.1, shade(q.maneCol ?? a.c2, 0.9), 0);
    }
  } else if (q.mane === 'lion') {
    // chest and shoulder mane
    for (const [dx, dy, r] of [[-0.9, -0.1, 1.4], [-0.3, 0.7, 1.25], [-1.5, 0.3, 1.2], [0.1, -0.5, 1.2]] as const) ball(ctx, H[0] + dx * h, H[1] + dy * h, r * h, shade(q.maneCol ?? a.c2, 0.92), 0);
  }
  if (q.mane === 'warthog' || q.mane === 'hyena' || q.mane === 'short' || q.mane === 'bison') {
    maneAlongBody(a, q, L, cy, hl);
  }
  ctx.save();
  ctx.translate(H[0], H[1]);
  ctx.rotate(ang);
  const mouth = a.eat ? 0.25 + 0.75 * Math.abs(Math.sin(a.t * 6)) * e : a.walk && q.head === 'dog' ? 0.4 : 0;
  head(a, q, h, mouth);
  ctx.restore();
  if (a.eat && e > 0.6 && q.head !== 'elephant') {
    // a few blades of grass at the mouth
    const gx = H[0] + h * (q.head === 'horse' || q.head === 'deer' || q.head === 'bovine' || q.head === 'camel' ? 1.5 : 1.3);
    for (const dx of [-0.2, 0, 0.2]) stroke(ctx, [[gx + dx * h, 0], [gx + dx * h * 1.5, -h * 0.5]], '#5ea040', Math.max(0.8, h * 0.08));
  }
}

function maneAlong(a: A, q: Q, from: Pt, to: Pt, h: number): void {
  const { ctx } = a;
  const col = q.maneCol ?? a.c2;
  const n = 6;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = lerp(from[0], to[0], u) - h * 0.75 + (a.walk ? Math.sin(a.t * 8 + i) * 0.4 : 0);
    const y = lerp(from[1], to[1], u) - h * 0.35;
    poly(ctx, [[x, y], [x - h * 0.25, y + h * 0.3], [x + h * 0.4, y + h * 0.5], [x + h * 0.35, y + h * 0.1]], col);
  }
}

function maneAlongBody(a: A, q: Q, L: number, cy: number, hl: number): void {
  const { ctx } = a;
  const col = q.maneCol ?? a.c2;
  const hh = (q.hgt * L) / 2;
  const n = q.mane === 'warthog' || q.mane === 'hyena' ? 7 : 4;
  const spike = q.mane === 'bison' ? 0 : 1;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const x = lerp(hl * 0.7, -hl * (q.mane === 'warthog' ? 0.3 : 0.1), u);
    const y = cy - hh * 0.95 - (q.hump ?? 0) * L * (1 - u) - (q.slope ?? 0) * L * u * -0.0;
    if (q.mane === 'bison') continue;
    poly(ctx, [[x - L * 0.03, y + L * 0.03], [x - L * 0.07 * (1 + spike), y - L * 0.09 - u * L * 0.01], [x + L * 0.03, y + L * 0.02]], col);
  }
}

export type { Ctx };

/** A sea otter floats on its back in the water, a shell on its tummy. */
export function seaOtter(a: A): void {
  const { ctx, L } = a;
  const bob = Math.sin(a.t * 1.5 + a.seed * 5) * L * 0.012;
  const body = a.c1;
  const face = mix(a.c1, '#f0e2c8', 0.62);
  // water rings
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  for (const k of [1, 1.35]) { ctx.beginPath(); ctx.ellipse(0, 0, L * 0.62 * k, L * 0.16 * k, 0, 0, Math.PI * 2); ctx.stroke(); }
  const paddle = a.walk ? Math.sin(a.t * 6) * L * 0.04 : 0;
  const y0 = -L * 0.1 + bob;
  // tail and hind flippers at the left end
  curve(ctx, [[-L * 0.45, y0 + L * 0.02], [-L * 0.62, y0 + L * 0.02 + paddle], [-L * 0.72, y0 - L * 0.04]], shade(body, 0.85), Math.max(2, L * 0.07));
  for (const [dy, far] of [[-0.14, true], [-0.02, false]] as const) oval(ctx, -L * 0.52, y0 + dy * L - L * 0.06, L * 0.15, L * 0.06, far ? shade(body, 0.7) : shade(body, 0.85), -0.5 + paddle * 0.05);
  // body, belly up
  oval(ctx, 0, y0, L * 0.5, L * 0.17, body, 0, 'rgba(40,24,10,0.3)');
  oval(ctx, L * 0.02, y0 - L * 0.07, L * 0.4, L * 0.09, mix(body, '#f0e2c8', 0.4), 0);
  // the shell and the paws
  if (a.eat) {
    const lift = Math.abs(Math.sin(a.t * 3)) * L * 0.08;
    ball(ctx, L * 0.38, y0 - L * 0.2 - lift, L * 0.06, '#e8ddd0', 0);
    stroke(ctx, [[L * 0.2, y0 - L * 0.12], [L * 0.34, y0 - L * 0.2 - lift]], body, Math.max(2, L * 0.06));
  } else {
    ball(ctx, L * 0.12, y0 - L * 0.17, L * 0.065, '#e8ddd0', 0);
    stroke(ctx, [[L * 0.2, y0 - L * 0.1], [L * 0.1, y0 - L * 0.16]], shade(body, 0.85), Math.max(2, L * 0.06));
    ball(ctx, L * 0.1, y0 - L * 0.16, L * 0.04, shade(body, 0.8), 0);
  }
  // head
  const hx = L * 0.5;
  const hy = y0 - L * 0.12;
  ball(ctx, hx, hy, L * 0.17, face, 0.06);
  ball(ctx, hx - L * 0.1, hy - L * 0.13, L * 0.045, shade(body, 0.9), 0);
  ball(ctx, hx + L * 0.12, hy + L * 0.04, L * 0.09, mix(face, '#ffffff', 0.35), 0);
  ball(ctx, hx + L * 0.19, hy + L * 0.01, L * 0.035, '#2a1810', 0);
  eye(a, hx + L * 0.03, hy - L * 0.04, Math.max(1.1, L * 0.028));
  for (const dy of [-0.02, 0.03]) stroke(ctx, [[hx + L * 0.14, hy + L * (0.05 + dy)], [hx + L * 0.27, hy + L * (0.06 + dy * 2)]], 'rgba(255,255,255,0.85)', 0.6);
  curve(ctx, [[hx + L * 0.16, hy + L * 0.08], [hx + L * 0.1, hy + L * 0.11], [hx + L * 0.05, hy + L * 0.08]], 'rgba(60,30,20,0.6)', 0.7);
  if (a.sleep) zzz(a, hx + L * 0.1, hy - L * 0.2, Math.max(2, L * 0.08));
}
