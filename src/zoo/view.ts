// "Zoo Manager": the screen. The child's own zoo, seen from an angle, built with the dollars that learning
// pays. A canvas shows the zoo; a bar of tools at the bottom opens the build menu, the staff, the goals
// and the entrance price; tapping an animal, a guest or a thing opens its card.
import './zoo.css';
import './zoo-fa.css';
import './zoo-restyle-a.css';
import './zoo-b7a.css';
import './zoo-b6a.css';
import './zoo-b6b.css';
import './zoo-polish.css';
import { go, refresh, state, type Screen } from '../app';
import { hook } from '../hook';
import { lang, t, ui, type SayKey, type UiKey } from '../i18n';
import { clampZoom, fit, fromIso, toIso, type Cam } from '../farm/iso';
import { flipped, fromScreen, pan, setFlip, tileAt, toScreen, toScreenView, zoomAt } from './flip';
import { depthOf, rotFacing, rotPoint, rotRect, rotTile, setTurn, turnNow, unrotPoint, type Quarter } from './turn';
import { turnedView } from './turn-zoo';
import { sfx } from '../sfx';
import { musicFor } from '../music';
import { dialog, speaker, topBar, type Dialog } from '../ui/common';
import { button, h, icon, pic } from '../ui/dom';
import { testToolsButton } from '../ui/testtools';
import { say } from '../voice/player';
import {
  brushId, brushPrice, buildPlan, cutOff, reachNow, buyAnimal, buyLand, fire, hire, planRect, quotePlan, isOpen, landForSale, lineTiles, paint, place, rotateItem, quote, removeItem, research, researchPrice, ringTiles, sellAnimal, sellValue, setPrice, starsFor, canPlace,
  type Brush, type Done, type Why,
} from './actions';
import {
  CAT_ICON, CAT_NAME, FENCES, GROUNDS, ITEM, ITEMS, PATHS, STAFF, STAFF_TYPES, BLOCK, itemsOf, sizeOf, type Cat, type Item,
} from './catalogue';
import { SPECIES, speciesOf } from './data';
import { costsPerDay, ratingOf, valueHint, STAR_AT } from './economy';
import { GOALS, goalStates, nextGoals } from './goals';
import { dailyBody, dailyReady, firstPenCard, gradeGoals, needsPreview, trophyBody } from './view-b1';
import { houser } from './needspreview';
import { fpAdvance, fpAnimal, fpCurrent, fpDone, fpSkip } from './firstpen';
import { checkDaily, ensureDaily } from './dailyzoo';
import { dayNumber } from './bonus';
import { giveTrophy, goalTrophyKey, trophiesDue, trophyKey } from './trophies';
import { History } from './history';
import { MISSIONS, checkMissions, currentMission, missionCount, skipMissions, type Mission } from './missions';
import { starPlan, type StarPart } from './stars';
import { animalOfDay, seasonOf, weatherOf, type Weather } from './day';
import { giveSticker } from './rewards';
import { ANIMAL_KINDS, bookCount, giveBookStickers, kindOf, trackBest, type AnimalKind } from './book';
import { ANIMAL_KIND_WORD, bookPanel } from './book-view';
import { brandPanel } from './brand-view';
import { gateSection, levelSection } from './view-b6b';
import { nextFacing, swapsSides } from './facing';
import { logoHex, setTheme, themeOf } from './brand';
import { TREATS_PER_DAY, treatAnimal, treatState } from './feed';
import type { PanelCtx } from './panels';
import { speakOnTap } from './tapsay';
import { drawMeerkat, MEERKAT_H, MEERKAT_W } from './art/guide';
import { meerkatPicture, wardrobePanel } from './view-b2';
import { babyWatch, cardsPanel, eatsLine, feedPicker, growthLine, likesLine, movePanel, namePicker, ageText, soundsPanel, stageName, stageStrip, toyHint, troughSection, unseenCards } from './view-b3';
import { stageOf } from './growth';
import { dietBonus, TROUGH } from './feeding';
import { toyJoy } from './toys';
import { HINT_TEXT, hintDue, newGuide, nextHint, type HintId } from './guide';
import { saveProfile } from '../db';
import { stickerArt } from '../ui/sticker-art';
import { SHOW_LENGTH, SHOW_TIMES, PLANS, PLAN, SELL_BACK, canPerform, type Plan } from './catalogue';
import { HEAL_COST, talkCtx, rand, analyse, feedEnclosure, healEnclosure, newParty, nextShow, showOn, stepZoo, fastForward, thoughtOf, DAY_SECONDS, type Ev } from './sim';
import { actOf, summarise, topNeed, type Fix } from './mood';
import { drawBubble, drawEmoji } from './artapi';
import { animalsIn } from './habitat';
import { setUse3d, use3d } from './3d/hook';
import { ENTRANCE, idx, inside, layoutOf, unkey, unreachable, type Layout } from './layout';
import { at as isoAt, gfxLevel, setGfxLevel, sparkles } from './gfx';
import { groundChanged } from './gfx-ground';
import { THOUGHT_ICON, weatherDrawn, drawAnimalPicture, drawFencePicture, drawGroundPicture, drawPlanPicture, drawThingPicture, renderZoo, tankEnv, type Floater, type Scene, type Selection } from './render';
import { tankSpotFor } from './tank';
import * as ACTIONS from './actions';
import { loadZoo, mend, saveZoo, zooReadFailed } from './state';
import { animalCall } from './sounds';
import { currentHoliday, eggsOf, findEgg, resetEvents, setDateSource, setHolidayOverride } from './events';
import { phaseOf } from './hours';
import { answerTap, earnPoints, happinessSection, itemAbout, levelBlock, levelChip, petBlock, reactB4, setNeedNames, tripChip, tripPanel, likesBlock, requestBlock, type B4Hooks } from './view-b4';
import { addRequest, litterAt, litterTiles, openRequests, petInfo, pickLitter, requestOf, tapGuest } from './b4-guests';
import { happinessParts } from './b4-happy';
import { extrasPanel, itemAboutB5, itemExtraButton, habitatPanel, hospitalPanel, reactB5, shopPanel, trainPanel, zoneLabel, ZONE_COLOUR, zonesPanel, toursPanel, themesPanel, musicPanel, safariPanel, type B5Hooks } from './view-b5';
import { hasHeli } from './b5-hosp';
import { colourWalls, upgradeWalls, wallLevelName, WALL_PALETTE } from './b6a-wall';
import { moveEnclosure, type MoveWhy } from './b6a-move';
import { createMove } from './view-b6a-move';
import { wallBlock } from './view-b6a';
import { setAmbience, stopAmbience, ambienceState } from './ambience';
import type { B5Scene } from './b5-draw';
import { resetB4, type ReqKind } from './b4-rt';
import { canTrain, levelOf, safetyOf, trainStaff } from './b4-staff';
import { tripSee, tripTask } from './b4-trip';
import { babyParty, guestSentence, hoursSection, hoursTag, reactFb, rescueSection, offerPanel, type FbCtx } from './ui-fb';
import { runPreview, type Preview } from './preview';
import { arrivalsState } from './arrivals';
import { canImprove } from './traits';
import { cleanerNote, crowdSection, pickList, specLine, traitBlock } from './view-crew';
import { createB7a } from './view-b7a';
import { createB7b } from './view-b7b';
import { createZux, whyOf } from './view-zux';
import { createNeeds } from './view-needs';
import { animalWhy, cornerFor, footOf, homeOf, moveAnimalTo, moveItem, movePath, moveWhy, pathWhy, type MoveSel } from './move-item';
import { facingOf } from './facing';
import { key as tileKey } from './layout';
import { fitOf, sideAtScreen, sidesOnScreen, type FitKind } from './zux-pen';
import { animalNeeds, penNeeds } from './needs';
import { readyPen } from './readypen';
import { growPen, penBox, shrinkPen, type PenDone, type Side } from './b7b-pen';
import { factsOf, factText, firstFact, nextFact } from './facts';
import { wallTiles } from './b6a-wall';
import { variantById } from './b7b-variants';
import { COLLECTION } from './b7b-album';
import { syncB7b } from './b7b';
import { levelOpen, mapOldSave } from './b7a-xp';
import { DRAWER_TABS, PIN_PIC, TAB_WORD, isNewCard, levelProgress, markSeen, pinsOf, seenCards, type Pin } from './restyle-a';
import { CONTINENTS, type Act, type Face, type GuestKind, type Need, type PathKind, type Species, type Terrain, type Thought, type Zoo, type ZooAnimal, type ZooVisitor, StaffKind } from './types';

type Shape = 'line' | 'ring' | 'rect' | 'free';
type Mode =
  | { type: 'play' }
  | { type: 'brush'; brush: Brush; shape: Shape; shapes: Shape[] }
  | { type: 'place'; kind: string; x: number; y: number; f: boolean; r: number }
  | { type: 'animal'; sp: string }
  | { type: 'land' }
  | { type: 'plan'; id: string }
  | { type: 'movepen' }
  | { type: 'penfit'; id: number; side: Side | null; kind: FitKind }
  /** (needs batch) Move mode: what is held (null: nothing yet), where it hangs (null: still at home), its turn, and whether a finger is dragging it */
  | { type: 'moveitem'; sel: MoveSel | null; at: { x: number; y: number } | null; f: boolean; r: number; drag: boolean };

const name = (x: { name: Record<'af' | 'en', string> }) => x.name[lang()];
const spName = (s: Species) => (lang() === 'af' ? s.af : s.en);
const spFact = (s: Species) => (lang() === 'af' ? s.funAf : s.funEn);
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const WHY: Record<Why, SayKey> = {
  money: 'zooNoMoney', locked: 'zooLockedWhy', blocked: 'zooBlocked', land: 'zooNotYours', entrance: 'zooBlocked', outside: 'zooNotYours', nothing: 'zooNothing', unknown: 'zooNothing',
  noenclosure: 'zooNeedFence', needwater: 'zooNeedSeaWater', taken: 'zooBlocked', adjacent: 'zooNotYours', full: 'zooBlocked', straddle: 'zooBlocked', small: 'zooPlanSmall', path: 'zooPathHere', cap: 'zooBlocked',
};
/** The words for why something cannot be placed (the cap on zoo trains has its own, shown but not spoken). */
let capText: () => string | null = () => null;
const whyText = (why: Why): string => (why === 'cap' ? capText() ?? ui('b5TrainCap') : t(WHY[why]));
/** why a pen cannot be put down where it hangs (batch 6a; shown, not spoken) */
const MOVE_WHY: Record<Exclude<MoveWhy, 'same'>, UiKey> = { nothing: 'b6aWhyNothing', open: 'b6aWhyOpen', land: 'b6aWhyLand', path: 'b6aWhyPath', taken: 'b6aWhyTaken', entrance: 'b6aWhyEntrance' };

const PIC_FOR_STAFF: Record<string, string> = { keeper: 'zoo-keeper', cleaner: 'broom', vet: 'stethoscope', attendant: 'shopping-bags', guide: 'information', entertainer: 'clown-face', security: 'police-officer', ranger: 'compass', photographer: 'camera', mascot: 'teddy-bear' };

/** A small picture drawn with the zoo's own sprites. */
function thumb(draw: (g: CanvasRenderingContext2D) => void, size = 64): HTMLCanvasElement {
  const c = h('canvas', { class: 'zoo-thumb', width: size * 2, height: size * 2 });
  c.style.width = `${size}px`;
  c.style.height = `${size}px`;
  const g = c.getContext('2d');
  if (g) {
    g.scale(2, 2);
    try { draw(g); } catch { /* a missing sprite is simply not drawn */ }
  }
  return c;
}
function speciesThumb(s: Species, size = 84): HTMLCanvasElement {
  const c = thumb((g) => drawAnimalPicture(g, s, size, redraw), size);
  // the 3D picture of the animal arrives a moment after the card is opened: draw it again then
  function redraw(): void {
    const g = c.getContext('2d');
    if (!g) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    g.scale(2, 2);
    try { drawAnimalPicture(g, s, size); } catch { /* the flat art stays */ }
  }
  return c;
}
const itemThumb = (it: Item, size = 84): HTMLCanvasElement => thumb((g) => drawThingPicture(g, it, size), size);
/** A ready-made pen, small: its own ground and fence with an animal that likes it. */
function planThumb(pl: Plan, sp: Species, size = 124): HTMLCanvasElement {
  const paint = (g: CanvasRenderingContext2D, again?: () => void): void => drawPlanPicture(g, pl, sp, size, again);
  const c = thumb((g) => paint(g, () => {
    const g2 = c.getContext('2d');
    if (!g2) return;
    g2.setTransform(1, 0, 0, 1, 0, 0);
    g2.clearRect(0, 0, c.width, c.height);
    g2.scale(2, 2);
    try { paint(g2); } catch { /* the flat art stays */ }
  }), size);
  // (the pen lies low in its square: the empty part above it is left out)
  c.style.marginTop = `${-Math.round(size * 0.24)}px`;
  return c;
}
const groundThumb = (what: { terrain?: Terrain; path?: PathKind }, size = 84): HTMLCanvasElement => thumb((g) => drawGroundPicture(g, what, size), size);
const fenceThumb = (kind: string, size = 84, gate = false): HTMLCanvasElement => thumb((g) => drawFencePicture(g, kind, size, gate), size);

export async function zooScreen(): Promise<Screen> {
  const p = state.profile!;
  const zoo: Zoo = await loadZoo(p.id);
  zoo.band = p.age;
  ensureDaily(zoo, dayNumber(new Date()));
  let mode: Mode = { type: 'play' };
  /** batch 6a: the pen that is lifted while the child moves it */
  const mv = createMove(() => zoo);
  let mvDrag: { tile: { x: number; y: number }; spot: { ox: number; oy: number; rot: number } } | null = null;
  let open: Dialog | null = null;
  let disposed = false;
  let dirty = true;
  let speed = 1;
  let still = false;
  let panOnly = false;
  let selected: Selection | null = null;
  const hist = new History();
  const floats: Floater[] = [];
  let t0 = 0;

  // (a zoo whose storage could not be read is only looked at: saving would write a fresh zoo over the real one)
  const readFailed = zooReadFailed();
  const save = async () => {
    dirty = false;
    if (readFailed) return;
    await saveZoo(p.id, zoo);
  };
  const touched = () => {
    dirty = true;
    groundChanged();
  };
  const close = () => {
    open?.close();
    open = null;
    cardUpdate = null;
  };

  // ----- the frame -----

  const dollarChip = button('pill farm-chip zoo-chip dollar-chip', () => void say(t('zooDollars')));
  const starChip = button('pill farm-chip zoo-chip star-chip', () => starPanel());
  starChip.dataset.action = 'stars';
  const clockChip = button('pill farm-chip zoo-chip clock-chip', () => void say(t('zooClock')));
  const moodChip = button('pill farm-chip zoo-chip mood-chip', () => moodPanel());
  moodChip.dataset.action = 'mood';
  moodChip.setAttribute('aria-label', t('zooMoodTitle'));
  const canvas = h('canvas', { class: 'farm-canvas zoo-canvas', 'aria-label': t('zooTitle') });
  const stage = h('div', { class: 'farm-stage zoo-stage' }, canvas);
  const modeBar = h('div', { class: 'farm-modebar zoo-modebar', hidden: true });
  const tools = h('nav', { class: 'farm-tools zoo-tools' });
  const toasts = h('div', { class: 'farm-toasts' });
  const banner = h('div', { class: 'zoo-banner', hidden: true });
  const zoomIn = button('round farm-zoom plus', () => zoomBy(1.3), '+');
  const zoomOut = button('round farm-zoom minus', () => zoomBy(1 / 1.3), '−');
  const fitBtn = button('round farm-zoom fit', () => fitAll(), icon('fit'));
  zoomIn.dataset.action = 'zoom-in';
  zoomOut.dataset.action = 'zoom-out';
  fitBtn.dataset.action = 'zoom-fit';
  zoomIn.setAttribute('aria-label', 'Zoom in');
  zoomOut.setAttribute('aria-label', 'Zoom out');
  fitBtn.setAttribute('aria-label', 'Fit');
  // the speed of the zoo's time: paused, normal or fast (a paused zoo stands still, and the child can still build)
  const SPEEDS: Array<[number, string, SayKey]> = [[0, '❚❚', 'zooSpeedPause'], [1, '▶', 'zooSpeedNormal'], [3, '▶▶', 'zooSpeedFast']];
  const speedChip = h('div', { class: 'zoo-speedbar', role: 'group', 'aria-label': t('zooSpeed') }, ...SPEEDS.map(([v, mark, key]) => {
    const b = button('pill zoo-speed', () => { speed = v; void say(t(key)); drawSpeed(); }, mark);
    b.dataset.action = 'speed';
    b.dataset.speed = String(v);
    b.setAttribute('aria-label', t(key));
    return b;
  }));
  const drawSpeed = (): void => {
    for (const b of speedChip.querySelectorAll<HTMLElement>('button')) {
      const on = Number(b.dataset.speed) === speed;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    }
    el.dataset.speed = String(speed);
  };
  const weatherTag = h('span', { class: 'zoo-weather-tag' });
  const hoursChip = h('span', { class: 'zoo-hours-tag', 'data-hours': 'open' });
  // (areas) one status chip: the opening hours and the weather in a word each; a tap opens the More drawer (where the speed is) and says the time
  const statusChip = button('pill zoo-status-chip', () => { void say(t('zooClock')); openArea('more'); }, hoursChip, weatherTag);
  statusChip.dataset.action = 'status';
  statusChip.setAttribute('aria-label', ui('arStatus'));
  // the school trip's chip: what the class has seen so far (it shows while a trip is in the zoo)
  const tripTag = button('pill zoo-trip-tag zoo-trip-float', () => tripPanel(panelCtx, b4Hooks), pic('school'), h('span', { class: 'trip-text' }), h('span', { class: 'trip-short' }));
  tripTag.dataset.action = 'trip';
  tripTag.hidden = true;
  const gfxIcon = () => pic(gfxLevel() === 'normal' ? 'artist-palette' : 'leaf-fluttering-in-wind');
  const gfxChip = button('round farm-zoom zoo-gfx', () => {
    setGfxLevel(gfxLevel() === 'normal' ? 'light' : 'normal');
    gfxChip.replaceChildren(gfxIcon());
    gfxChip.title = t(gfxLevel() === 'normal' ? 'zooGfxNormal' : 'zooGfxLight');
    gfxChip.setAttribute('aria-label', gfxChip.title);
    quickToast('gfx', 'zoo-yes', null, t(gfxLevel() === 'normal' ? 'zooGfxNormal' : 'zooGfxLight'), t('zooGfxHint'));
  }, gfxIcon());
  // the tick box: animals in 3D (the default) or flat pictures
  const tick3d = h('label', { class: 'zoo-tick zoo-tick-3d', title: ui('zooTick3dHint') }, h('input', { type: 'checkbox', 'data-action': 'tick-3d', 'aria-label': ui('zooTick3d') }), h('span', {}, '3D'));
  const tickBox = tick3d.querySelector('input') as HTMLInputElement;
  tickBox.checked = use3d();
  tickBox.addEventListener('change', () => {
    setUse3d(tickBox.checked);
    sfx('tap');
    quickToast('gfx', 'zoo-yes', null, ui('zooTick3d') + (tickBox.checked ? ' ✓' : ' ✗'), ui('zooTick3dHint'));
  });
  gfxChip.dataset.action = 'gfx';
  gfxChip.title = t(gfxLevel() === 'normal' ? 'zooGfxNormal' : 'zooGfxLight');
  gfxChip.setAttribute('aria-label', gfxChip.title);
  // the friendly meerkat guide: a bubble with the hint, and the meerkat that repeats it when it is tapped
  const GS = 1.5;
  const guideCanvas = h('canvas', { class: 'zoo-guide-art', width: Math.round(MEERKAT_W * GS), height: Math.round(MEERKAT_H * GS), 'aria-hidden': 'true' });
  const guideText = h('p', { class: 'guide-text' });
  const guideBubble = button('zoo-guide-bubble', () => guideTap(), guideText);
  guideBubble.hidden = true;
  guideBubble.dataset.action = 'guide-bubble';
  const guideBtn = button('zoo-guide-btn', () => guideTap(), guideCanvas);
  guideBtn.dataset.action = 'guide';
  guideBtn.setAttribute('aria-label', t('mkGuideName'));
  const guideBox = h('div', { class: 'zoo-guide' }, guideBtn);
  // flip view: the whole picture mirrored left to right (flip.ts); saved with the zoo
  const flipChip = button('pill zoo-flip', () => setFlipView(!zoo.extra.flip), pic('left-right-arrow'), h('span', { class: 'zoo-flip-word' }, ui('zooFlip')));
  flipChip.dataset.action = 'flip';
  flipChip.title = ui('zooFlipHelp');
  flipChip.setAttribute('aria-label', `${ui('zooFlip')}: ${ui('zooFlipHelp')}`);
  // turn view: four quarter turns of the whole zoo (turn.ts); two round buttons beside the flip chip, saved with the zoo
  const turnLeft = button('round farm-zoom zoo-turn zoo-turn-left', () => turnBy(-1), '↺');
  const turnRight = button('round farm-zoom zoo-turn zoo-turn-right', () => turnBy(1), '↻');
  turnLeft.dataset.action = 'turn-left';
  turnRight.dataset.action = 'turn-right';
  for (const [b, k] of [[turnLeft, 'zooTurnLeft'], [turnRight, 'zooTurnRight']] as const) {
    b.title = ui(k);
    b.setAttribute('aria-label', ui(k));
  }
  const turnRow = h('div', { class: 'zoo-turn-row' }, turnLeft, turnRight);
  const wardrobeBtn = button('round zoo-wardrobe-btn', () => openWardrobe(), pic('top-hat'));
  wardrobeBtn.dataset.action = 'wardrobe';
  wardrobeBtn.title = ui('wrOpen');
  wardrobeBtn.setAttribute('aria-label', ui('wrOpen'));
  guideBox.replaceChildren(h('div', { class: 'zoo-guide-btn-wrap' }, guideBtn, wardrobeBtn));
  // (restyle A) the helper: the meerkat's portrait at the top left with a speech bubble beside it (the hint banner and the meerkat's own hint share the bubble place)
  const helper = h('div', { class: 'ra-helper' }, guideBox, h('div', { class: 'ra-speech' }, banner, guideBubble));
  // (restyle A) pins over the pens that need something
  const pinLayer = h('div', { class: 'ra-pins' });
  const zooms = h('div', { class: 'farm-zooms zoo-zooms', hidden: true }, zoomIn, zoomOut, fitBtn, h('div', { class: 'zoo-gfx-row' }, tick3d, gfxChip), flipChip, turnRow);
  const cameraBtn = button('round zoo-camera-btn', () => setCamera(zooms.hidden), pic('camera'), h('span', { class: 'zoo-camera-word' }, ui('arCamera')));
  cameraBtn.dataset.action = 'camera';
  cameraBtn.title = ui('arCameraHelp');
  cameraBtn.setAttribute('aria-label', `${ui('arCamera')}: ${ui('arCameraHelp')}`);
  cameraBtn.setAttribute('aria-expanded', 'false');
  function setCamera(on: boolean): void {
    zooms.hidden = !on;
    cameraBtn.classList.toggle('on', on);
    cameraBtn.setAttribute('aria-expanded', String(on));
    stage.dataset.camera = on ? '1' : '0';
  }
  stage.append(h('div', { class: 'zoo-camera' }, cameraBtn, zooms), pinLayer, helper, h('div', { class: 'zoo-corner' }, statusChip), tripTag);
  const testBtn = testToolsButton(() => refresh(), undefined, () => zoo);
  if (testBtn) {
    testBtn.classList.add('test-float');
    stage.append(testBtn);
  }
  const el = h('main', { class: 'screen farm zoo' },
    topBar({ title: t('zooTitle'), say: t('zooTitle'), right: [dollarChip, moodChip, starChip, clockChip] }),
    stage, modeBar, tools, toasts,
  );

  // ----- the picture -----

  const g = canvas.getContext('2d')!;
  const size = { w: 800, h: 500 };
  let dpr = 1;
  let cam: Cam = { x: 0, y: 100, zoom: 1 };
  let placed = false;
  let ghost: Scene['ghost'] = null;
  let preview: Scene['preview'] = null;
  const words = (): Record<Thought, string> => ({
    hungry: t('zooThHungry'), thirsty: t('zooThThirsty'), toilet: t('zooThToilet'), tired: t('zooThTired'), love: t('zooThLove'), broke: t('zooThBroke'),
    dirty: t('zooThDirty'), scared: t('zooThScared'), pricey: t('zooThPricey'), bored: t('zooThBored'), happy: t('zooThHappy'),
    lost: t('zooThLost'), crowded: t('zooThCrowded'), wow: t('zooThWow'), queue: t('zooThQueue'), litter: t('zooThLitter'), sadanimals: t('zooThSadAnimals'), photo: t('zooThPhoto'), sad: t('zooThSad'), angry: t('zooThAngry'),
  });
  /** The unzoomed picture point of a point of the zoo, as the picture is turned now (turn.ts). */
  const isoOf = (x: number, y: number): { x: number; y: number } => {
    const q = rotPoint(turnNow(), x, y);
    return toIso(q.x, q.y);
  };
  /** The point of the zoo that is in the middle of the screen. */
  const centreOf = (c: Cam): { x: number; y: number } => {
    const f = fromIso(c.x, c.y);
    return unrotPoint(turnNow(), f.x, f.y);
  };
  const fitAll = () => {
    const c = fit(size, 0, 0, BLOCK, BLOCK, 0.92);
    cam = { ...c, zoom: Math.min(1.3, Math.max(0.5, c.zoom)) };
  };
  const resize = () => {
    const r = stage.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    size.w = r.width;
    size.h = r.height;
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    canvas.style.width = `${r.width}px`;
    canvas.style.height = `${r.height}px`;
    if (!placed) {
      placed = true;
      fitAll();
    }
  };
  const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  watcher?.observe(stage);
  function zoomBy(f: number): void {
    cam = zoomAt(cam, size, size.w / 2, size.h / 2, f);
    sfx('tap');
  }

  // ----- little helpers -----

  /** Good news that came while the meerkat was walking a new child through the first pen: shown once the guide is done, one at a time. */
  const toastQueue: Array<() => void> = [];
  function toast(cls: string, ...content: Array<Node | string | null>): void {
    // (the guide's card must stay readable: cheers and trophies wait until it is done; a "no" or a warning is shown at once)
    if (zoo.firstPen === 'on' && !cls.includes('zoo-no') && !cls.includes('zoo-warn')) {
      if (toastQueue.length < 8) toastQueue.push(() => showToast(cls, ...content));
      return;
    }
    showToast(cls, ...content);
  }
  function flushToasts(): void {
    if (!toastQueue.length) return;
    toastQueue.shift()?.();
    if (toastQueue.length) setTimeout(flushToasts, 1500);
  }
  /** Takes the oldest news away when there is too much of it. An undo is never pushed out by news: it is the only way back to an animal sent away. */
  function trimToasts(max: number): void {
    const news = [...toasts.children].filter((e) => (e as HTMLElement).dataset.toast !== 'action');
    for (let over = toasts.children.length - max; over > 0 && news.length > 1; over--) news.shift()?.remove();
  }
  /** Pop-ups do not pile up: at most two are on the screen, the newest in place of the oldest (so a cheer and its reward can stand together). */
  function showToast(cls: string, ...content: Array<Node | string | null>): void {
    const box = h('button', { class: `farm-toast zoo-toast ${cls}`, type: 'button' });
    for (const c of content) if (c) box.append(c);
    box.addEventListener('click', () => box.remove());
    toasts.append(box);
    trimToasts(2);
    setTimeout(() => box.remove(), cls.includes('zoo-aotd') ? 9000 : 4000);
  }
  /** Feedback on a tap that may come many times in a row (turning the view): shown at once, in place of the last one of its kind. */
  function quickToast(key: string, cls: string, ...content: Array<Node | string | null>): void {
    for (const old of toasts.querySelectorAll(`[data-key="${key}"]`)) old.remove();
    const box = h('button', { class: `farm-toast zoo-toast ${cls}`, type: 'button', 'data-key': key });
    for (const c of content) if (c) box.append(c);
    box.addEventListener('click', () => box.remove());
    toasts.append(box);
    trimToasts(2);
    setTimeout(() => box.remove(), 2500);
  }
  /** A toast that does something when it is tapped (an undo): it stays a little longer and says what a tap does. */
  function actionToast(cls: string, icon: Node | null, text: string, label: string, act: () => void): void {
    const box = h('button', { class: `farm-toast zoo-toast zoo-toast-act ${cls}`, type: 'button', 'data-toast': 'action' }, icon, h('span', {}, text), h('strong', { class: 'toast-act' }, label));
    box.addEventListener('click', () => { box.remove(); act(); });
    toasts.append(box);
    trimToasts(3);
    setTimeout(() => box.remove(), 8000);
  }
  const floatAt = (x: number, y: number, text: string, colour = '#ffd54f') => floats.push({ x, y, born: t0, life: 1.6, text, colour });
  const L = (): Layout => layoutOf(zoo);
  /** what the extra panels (logo, animal book) use of this screen */
  const panelCtx: PanelCtx = { zoo, profile: p, panel: (cls, title, clips, ...content) => panel(cls, title, clips, ...content), close: () => close(), toast: (cls, ...c) => toast(cls, ...c), touched: () => touched(), bars: () => bars() };
  // (batch 7a) level, pins, care games, equipment and tills
  const b7 = createB7a({
    ...panelCtx,
    floatAt: (x, y, text, colour) => floatAt(x, y, text, colour), burst: (x, y, n) => fb.burst(x, y, n),
    speciesThumb: (sp, sz) => speciesThumb(sp, sz), itemThumb: (it, sz) => itemThumb(it, sz),
    pinLayer, dollarChip, project: (x, y) => toScreen(cam, size, x, y), view: () => ({ w: size.w, h: size.h, zoom: cam.zoom }),
    playing: () => mode.type === 'play', layout: () => L(), animalCard: (id) => animalCard(id),
  });
  // (batch 7b) breeding upgrade, rare colours, family tree, album, pens that grow and shrink, decoration room
  const b7b = createB7b({
    ...panelCtx,
    floatAt: (x, y, text, colour) => floatAt(x, y, text, colour), burst: (x, y, n) => fb.burst(x, y, n), layout: () => L(),
    animalCard: (id) => animalCard(id), exhibitCard: (id) => exhibitCard(id), itemCard: (id) => itemCard(id),
    openBook: () => bookPanel(panelCtx, { open: () => openCards(), unseen: unseenCards(zoo), extras: () => extrasPanel(panelCtx, b5Hooks) }),
  });
  // (zoo ux) the fence card, the bigger / smaller mode and the food card
  const zux = createZux({
    ...panelCtx,
    layout: () => L(), exhibitCard: (id) => exhibitCard(id), animalCard: (id) => animalCard(id),
    startFit: (id, kind) => startFit(id, kind), startMove: (id) => startMove(id), startPlace: (kind) => startPlace(kind),
    done: (r, label, at, again) => done(r, label, at, again), floatAt: (x, y, text, colour) => floatAt(x, y, text, colour),
    feedPen: (exId) => { feedEnclosure(zoo, exId); touched(); sfx('star'); toast('zoo-yes', pic('zoo-feed', 'toast-pic'), t('zooFed')); },
  });
  // (needs batch) the "What I need" checklist, the "This animal needs" panel with the ready pen, and the pills of the animal mode bar
  const needsUi = createNeeds({
    ...panelCtx,
    layout: () => L(), animalCard: (id) => animalCard(id), exhibitCard: (id) => exhibitCard(id), feedCard: (id) => zux.feedCard(id), fenceCard: (id) => zux.fenceCard(id),
    startFit: (id, kind) => startFit(id, kind), startPlace: (kind, exId) => startPlace(kind, exId), startAnimal: (sp) => startAnimal(sp),
    done: (r, label, at, again) => done(r, label, at, again),
    healPen: (exId) => {
      const r = healEnclosure(zoo, exId);
      if (r.healed) { touched(); sfx('win'); toast('zoo-yes', pic('stethoscope', 'toast-pic'), t('zooHealed')); bars(); } else if (zoo.dollars < HEAL_COST) fail('money');
    },
    cleanPen: (exId, back) => b7.cleanPen(exId, back),
    feedPen: (exId) => { feedEnclosure(zoo, exId); touched(); sfx('star'); toast('zoo-yes', pic('zoo-feed', 'toast-pic'), t('zooFed')); bars(); },
    movePanel: (animalId) => movePanel(panelCtx, animalId, () => afterAction(), () => startMoveMode({ type: 'animal', id: animalId })),
    look: (x, y) => { const c = isoOf(x, y); cam = { ...cam, x: c.x, y: c.y }; },
    speciesThumb: (sp, sz) => speciesThumb(sp, sz), itemThumb: (it, sz) => itemThumb(it, sz), groundThumb: (terrain, sz) => groundThumb({ terrain }, sz), fenceThumb: (kind, sz) => fenceThumb(kind, sz),
  });
  capText = () => b7b.capText() ?? b7.limitText();
  stage.append(b7.chip);

  function panel(cls: string, title: string, clips: string | string[], ...content: Array<Node | null>): Dialog {
    close();
    const x = button('round panel-close', close, icon('close'));
    x.dataset.action = 'close';
    x.setAttribute('aria-label', lang() === 'af' ? 'Maak toe' : 'Close');
    const head = h('header', { class: 'panel-head' }, h('h2', {}, title), speaker(() => clips), x);
    open = dialog(`farm-panel zoo-panel ${cls}`, head, ...content);
    const mine = open;
    speakOnTap(mine.el);
    // (a tap on the picture that opened the card ends with a click under the same finger: a button of the new card must not take it as its own)
    const born = performance.now();
    const fromTap = born - lastCanvasTap < 120;
    const ghost = (e: MouseEvent): boolean => fromTap && e.isTrusted && performance.now() - born < 400 && Math.hypot(e.clientX - lastTapPt.x, e.clientY - lastTapPt.y) < 14;
    mine.el.addEventListener('click', (e) => { if (ghost(e) && (e.target as Element | null)?.closest('button')) { e.stopPropagation(); e.preventDefault(); } }, true);
    open.el.addEventListener('click', (e) => {
      if (e.target === mine.el && !ghost(e)) close();
    });
    return open;
  }

  /** a progress bar with a label (0..100) */
  function meter(label: string, value: number, cls = ''): HTMLElement {
    const v = Math.max(0, Math.min(100, Math.round(value)));
    const tone = v >= 66 ? 'good' : v >= 36 ? 'mid' : 'bad';
    return h('div', { class: `zoo-meter ${cls}`.trim(), 'data-value': v },
      h('span', { class: 'meter-label' }, label),
      h('span', { class: 'meter-bar' }, h('span', { class: `meter-fill ${tone}`, style: `width:${v}%` })));
  }

  function fail(why: Why, extra?: string): void {
    sfx('tap');
    toast('zoo-no', pic(why === 'money' ? 'money-with-wings' : 'prohibited', 'toast-pic'), whyText(why), extra ?? null);
    if (why !== 'cap') void say(t(WHY[why]));
  }
  function done(r: Done, label: string, at?: { x: number; y: number }, again?: () => Done): boolean {
    if (!r.ok) {
      fail(r.why);
      return false;
    }
    hist.push({ label, undo: r.undo, redo: again ?? (() => r) });
    touched();
    sfx(r.cost > 0 ? 'build' : 'star');
    if (at && r.cost !== 0) floatAt(at.x, at.y, r.cost > 0 ? `-${money(r.cost)}` : `+${money(-r.cost)}`, r.cost > 0 ? '#ffab91' : '#a5d6a7');
    if (at && r.cost > 0) { const q = isoAt(at.x, at.y); sparkles(q.x, q.y - 8, 12); }
    afterAction();
    return true;
  }
  /** after anything the child did: missions may be done now */
  function afterAction(): void {
    const won = checkMissions(zoo, analyse(zoo));
    react(won.map((m): Ev => ({ type: 'mission', id: m.id, dollars: m.dollars })));
    checks();
    bars();
  }

  // ----- the first pen, the daily tasks and the trophies -----

  /** what may have changed: the guide's steps, the daily tasks and the trophies (called after what the child did, and now and then) */
  function checks(): void {
    let changed = false;
    if (ensureDaily(zoo, dayNumber(new Date()))) changed = true;
    if (zoo.firstPen === 'on' && fpAdvance(zoo)) {
      changed = true;
      hintShown = null;
      toast('zoo-yes medal-won', pic('trophy', 'toast-pic'), t('fpDone'));
      sfx('fanfare');
      void say(t('fpDone'));
      setTimeout(flushToasts, 2500);
    }
    const paid = checkDaily(zoo);
    for (const task of paid.tasks) {
      changed = true;
      toast('zoo-yes medal-won', pic(task.icon, 'toast-pic'), ui('dzDoneToast'), h('small', {}, `${task[lang()]} +${money(task.dollars)}`));
      sfx('win');
    }
    if (paid.bonus) toast('zoo-yes medal-won', pic('trophy', 'toast-pic'), ui('dzAllToast'), `+${money(paid.bonus)}`);
    const an = analyse(zoo);
    for (const tr of trophiesDue(zoo, an)) {
      changed = true;
      const won = giveTrophy(p, zoo, trophyKey(tr.id), tr.tier);
      toast('zoo-yes sticker-won', won ? stickerArt(won.sticker, 'toast-sticker') : pic('trophy', 'toast-pic'), h('strong', {}, ui('tpNew')), h('small', {}, tr[lang()]));
      sfx('fanfare');
      void saveProfile(p);
    }
    if (changed) touched();
  }

  /** the button that the first-pen guide points at now: the tool, then the tab, then the card, then the OK of the place bar */
  function fpPulse(): void {
    for (const e of el.querySelectorAll('.fp-pulse')) e.classList.remove('pulse', 'fp-pulse');
    for (const e of document.querySelectorAll('.zoo-panel .fp-pulse')) e.classList.remove('pulse', 'fp-pulse');
    if (zoo.firstPen !== 'on') return;
    const step = fpCurrent(zoo);
    if (!step) return;
    const mark = (n: Element | null): void => { if (n) { n.classList.add('pulse', 'fp-pulse'); n.setAttribute('data-fp', step.id); } };
    // (needs batch) the "This animal needs" panel stands between the card and the pen: its "Put in a pen" button is the next thing to tap
    const putIn = document.querySelector('.zoo-animal-needs [data-action="put-in-pen"]');
    if (putIn && step.id === 'animal') return mark(putIn);
    const menu = document.querySelector('.zoo-menu');
    if (menu) {
      const tab = menu.querySelector<HTMLElement>(`.zoo-tab[data-cat="${step.tab}"]`);
      if (tab && !tab.classList.contains('on')) return mark(tab);
      const kind = step.id === 'animal' ? fpAnimal(zoo) : step.card;
      const card = kind ? menu.querySelector<HTMLElement>(`.zoo-card[data-kind="${kind}"]`) : null;
      if (card) {
        mark(card);
        if (!card.dataset.seen) { card.dataset.seen = '1'; card.scrollIntoView({ block: 'nearest' }); }
      }
      return;
    }
    if (mode.type === 'place') return mark(modeBar.querySelector('[data-action="mode-done"]'));
    if (mode.type === 'play') mark(AREA_OF[step.tool] === area ? tools.querySelector(`[data-tool="${step.tool}"]`) : tools.querySelector(`.zoo-area[data-area="${AREA_OF[step.tool] ?? 'build'}"]`));
  }

  // ----- the bars -----

  function bars(): void {
    const an = analyse(zoo);
    dollarChip.replaceChildren(h('span', { class: 'ra-coin', 'aria-hidden': 'true' }, '$'), h('span', { class: 'chip-text' }, money(zoo.dollars)));
    dollarChip.dataset.dollars = String(zoo.dollars);
    const s = zoo.stars;
    starChip.replaceChildren(h('span', { class: 'ra-star', 'aria-hidden': 'true' }, '★'), h('span', { class: 'ra-bar', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(levelProgress(zoo) * 100)}%` })), h('span', { class: 'ra-num' }, String(s)));
    starChip.dataset.stars = String(s);
    starChip.setAttribute('aria-label', `${ui('raLevelBar')}: ${s}`);
    const wx = weatherOf(zoo, zoo.day);
    weatherTag.textContent = `${t(SEASON_KEY[seasonOf(zoo.day)])} · ${t(WEATHER_KEY[wx])}`;
    const hh = Math.floor(zoo.minute / 60);
    const mm = Math.floor(zoo.minute % 60);
    const phase = phaseOf(zoo);
    const night = phase !== 'day';
    const ht = hoursTag(zoo);
    hoursChip.textContent = ht.text;
    hoursChip.dataset.hours = ht.state;
    const tc = tripChip(zoo);
    tripTag.hidden = !tc;
    if (tc) {
      (tripTag.querySelector('.trip-text') as HTMLElement).textContent = tc.text;
      (tripTag.querySelector('.trip-short') as HTMLElement).textContent = tc.short;
      tripTag.setAttribute('aria-label', tc.text);
      tripTag.classList.toggle('ready', tc.ready);
      tripTag.dataset.ready = tc.ready ? '1' : '0';
    }
    musicFor(phase === 'day' ? 'zoo' : 'zoo-night');
    clockChip.replaceChildren(pic(night ? 'crescent-moon' : 'sun'), h('span', { class: 'chip-text' }, `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`), h('span', { class: 'chip-day' }, `${t('zooDay')} ${zoo.day}`));
    clockChip.dataset.day = String(zoo.day);
    const ms = summarise(zoo);
    const happyGuests = zoo.visitors.filter((v) => v.mood >= 60).length;
    moodChip.replaceChildren(faceCanvas(ms.face, 30), h('span', { class: 'ra-num', title: ui('raHappyGuests') }, String(happyGuests)), ...(ms.complaints.length ? [h('span', { class: 'mood-badge' }, String(ms.complaints.reduce((n, c) => n + c.count, 0)))] : []));
    moodChip.dataset.happy = String(happyGuests);
    moodChip.dataset.face = ms.face;
    moodChip.dataset.avg = String(ms.avg);
    moodChip.dataset.guests = String(ms.guests);
    updateCard();
    bookTick();

    modeBar.hidden = mode.type === 'play';
    modeBar.dataset.mode = mode.type;
    el.dataset.mode = mode.type;
    modeBar.replaceChildren();
    if (mode.type === 'brush') {
      const b = mode.brush;
      modeBar.append(h('span', { class: 'mode-what' }, brushSwatch(b), h('span', {}, b.type === 'erase' ? t('zooEraseHint') : t('zooDragHint')), brushPrice(b) ? h('span', { class: 'price' }, `${money(brushPrice(b))} / ${t('zooTile')}`) : null));
      if (mode.shapes.length > 1) {
        for (const sh of mode.shapes) {
          const bt = button(`pill act shape ${mode.shape === sh ? 'on' : ''}`.trim(), () => {
            if (mode.type === 'brush') mode = { ...mode, shape: sh };
            bars();
          }, t(SHAPE_KEY[sh]));
          bt.dataset.shape = sh;
          modeBar.append(bt);
        }
      }
      const hand = button(`pill act ${panOnly ? 'on' : ''}`.trim(), () => {
        panOnly = !panOnly;
        bars();
      }, icon('hand'), h('span', {}, t('zooMoveView')));
      hand.dataset.action = 'pan';
      modeBar.append(hand, undoButton(), doneButton());
    } else if (mode.type === 'place') {
      const it = ITEM.get(mode.kind)!;
      const why = canPlace(zoo, mode.kind, mode.x, mode.y, mode.f);
      const ok = !why && zoo.dollars >= it.price;
      modeBar.append(h('span', { class: 'mode-what' }, itemThumb(it, 40), h('span', {}, name(it)), h('span', { class: `price ${zoo.dollars < it.price ? 'short' : ''}`.trim() }, money(it.price))));
      const yes = button(`round primary mode-done ${ok ? '' : 'dim'}`.trim(), () => commitPlace(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(ok);
      yes.setAttribute('aria-label', 'OK');
      const note = why ? h('span', { class: 'mode-note' }, whyText(why)) : zoo.dollars < it.price ? h('span', { class: 'mode-note' }, t('zooNoMoney')) : null;
      modeBar.append(...(note ? [note] : []), yes, rotateButton(), undoButton(), doneButton());
    } else if (mode.type === 'animal') {
      const sp = speciesOf(mode.sp)!;
      modeBar.append(h('span', { class: 'mode-what' }, speciesThumb(sp, 40), h('span', {}, `${spName(sp)} · ${t('zooTapEnclosure')}`), h('span', { class: `price ${zoo.dollars < sp.price ? 'short' : ''}`.trim() }, money(sp.price))), ...needsUi.modePills(sp.id), undoButton(), doneButton());
    } else if (mode.type === 'moveitem') {
      // (needs batch) Move mode: what is held, a one-line hint of what to do next, why it cannot go where it hangs, then OK, turn, undo and done
      const st = mode;
      const held = st.sel ? heldName(st.sel) : null;
      const why = st.sel ? mvWhy() : null;
      const yes = button(`round primary mode-done ${st.sel && why === null ? '' : 'dim'}`.trim(), () => commitMoveItem(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(Boolean(st.sel) && why === null);
      yes.setAttribute('aria-label', 'OK');
      const note = why && why !== 'same' ? h('span', { class: 'mode-note' }, mvWhyText(why)) : null;
      const hint = h('span', { class: 'mv-hint', 'data-step': st.sel ? 'drop' : 'pick' }, st.sel ? ui('mvHintDrop') : `${ui('mvHintPick')} ${ui('mvHintPen')}`);
      modeBar.append(h('span', { class: 'mode-what' }, held?.pic ?? icon('hand'), h('span', {}, held ? ui('mvWhat', { name: held.name }) : t('zooToolMove'))), hint, ...(note ? [note] : []), yes, ...(st.sel?.type === 'item' ? [rotateButton()] : []), undoButton(), doneButton());
    } else if (mode.type === 'land') {
      const zb = button('pill act', () => { leaveMode(); zonesPanel(panelCtx, b5Hooks); }, pic('world-map'), h('span', {}, ui('b5ZonesBtn')));
      zb.dataset.action = 'land-zones';
      modeBar.append(h('span', { class: 'mode-what' }, pic('zoo-land'), h('span', {}, t('zooTapLand'))), zb, doneButton());
    } else if (mode.type === 'movepen') {
      const why = mv.why();
      const yes = button(`round primary mode-done ${why ? 'dim' : ''}`.trim(), () => commitMove(), icon('check'));
      yes.dataset.action = 'mode-done';
      yes.dataset.ok = String(!why);
      yes.setAttribute('aria-label', 'OK');
      const note = why && why !== 'same' ? h('span', { class: 'mode-note' }, ui(MOVE_WHY[why])) : null;
      modeBar.append(h('span', { class: 'mode-what b6a-move-what' }, pic('zoo-move'), h('span', {}, ui('b6aMoving', { n: mv.exId() + 1 })), h('span', { class: 'mode-hint' }, ui('b6aMoveHint'))), ...(note ? [note] : []), yes, rotateButton(), doneButton());
    } else if (mode.type === 'penfit') {
      const st = mode;
      const fit = st.side ? fitOf(zoo, L(), st.id, st.side, st.kind) : null;
      preview = fit && fit.tiles.length ? { tiles: fit.tiles, ok: !fit.why } : null;
      modeBar.append(...zux.fitBar(st, fit, {
        pick: (side) => { if (mode.type === 'penfit') { mode = { ...mode, side }; sfx('tap'); bars(); } },
        kind: (kind) => { if (mode.type === 'penfit') { mode = { ...mode, kind, side: firstOpenSide(st.id, kind, mode.side) }; sfx('tap'); bars(); } },
        commit: () => commitFit(),
        extra: [undoButton(), fitDone(st.id)],
      }));
    } else if (mode.type === 'plan') {
      const plan = PLAN.get(mode.id)!;
      const q = hook().zooPreview as { cost: number; why: Why | null } | undefined;
      modeBar.append(h('span', { class: 'mode-what' }, speciesThumb(speciesOf(plan.sample) ?? SPECIES[0], 40), h('span', {}, `${name(plan)} · ${t('zooPlanDrag')}`), q && q.cost ? h('span', { class: `price ${q.cost > zoo.dollars ? 'short' : ''}`.trim() }, money(q.cost)) : null));
      const hand = button(`pill act ${panOnly ? 'on' : ''}`.trim(), () => { panOnly = !panOnly; bars(); }, icon('hand'), h('span', {}, t('zooMoveView')));
      hand.dataset.action = 'pan';
      modeBar.append(hand, undoButton(), doneButton());
    }
    modeBar.hidden = mode.type === 'play';

    tools.hidden = mode.type !== 'play';
    tools.replaceChildren();
    // (areas) the dock: five areas as big tabs, each with one row of tools (the open area's row shows above the tabs); the way to earn dollars stands beside them
    const drawers: Record<Area, HTMLElement> = { build: h('div', { class: 'zoo-drawer', 'data-area': 'build' }), animals: h('div', { class: 'zoo-drawer', 'data-area': 'animals' }), care: h('div', { class: 'zoo-drawer', 'data-area': 'care' }), zoo: h('div', { class: 'zoo-drawer', 'data-area': 'zoo' }), more: h('div', { class: 'zoo-drawer', 'data-area': 'more' }) };
    const tool = (grp: Area, id: string, picName: string, title: SayKey | UiKey, onTap: () => void, badge = 0, spoken = true) => {
      const label = spoken ? t(title as SayKey) : ui(title as UiKey);
      const b = button(`farm-tool zoo-tool t-${grp}`, () => {
        if (spoken) void say(label);
        onTap();
      }, pic(picName), h('span', { class: 'tool-name' }, label), badge ? h('span', { class: 'badge' }, String(badge)) : null);
      b.dataset.tool = id;
      b.dataset.badge = String(badge);
      drawers[grp].append(b);
      return b;
    };
    const claimable = goalStates(zoo, an).filter((x) => x.done && !x.paid).length;
    tool('build', 'build', 'hammer-and-wrench', 'zooToolBuild', () => buildMenu('plans'));
    tool('build', 'path', 'zoo-path', 'zooToolPath', () => buildMenu('paths'));
    tool('build', 'fence', 'zoo-fence', 'zooToolFence', () => buildMenu('fences'));
    tool('build', 'move', 'zoo-move', 'zooToolMove', () => startMoveMode());
    tool('build', 'erase', 'eraser', 'zooToolErase', () => startBrush({ type: 'erase' }));
    tool('build', 'rotate', 'repeat-button', 'zooToolRotate', () => rotateNow());
    tool('build', 'undo', 'zoo-undo', 'zooToolUndo', () => undoLast());
    if (hist.canRedo) tool('build', 'redo', 'zoo-redo', 'zooToolRedo', () => redoLast());
    tool('animals', 'animals', 'lion', 'zooToolAnimals', () => buildMenu('animals'));
    tool('animals', 'book', 'open-book', 'zooBook', () => bookPanel(panelCtx, { open: () => openCards(), unseen: unseenCards(zoo), extras: () => extrasPanel(panelCtx, b5Hooks) }), unseenCards(zoo));
    drawers.animals.append(b7b.albumTool());
    tool('care', 'staff', 'zoo-keeper', 'zooToolStaff', () => staffPanel());
    const priceTool = tool('care', 'price', 'admission-tickets', 'zooGateTitle', () => pricePanel());
    priceTool.dataset.action = 'price';
    priceTool.dataset.price = String(zoo.price);
    priceTool.dataset.value = valueHint(zoo.price, an.worth);
    priceTool.append(h('span', { class: `value-dot ${valueHint(zoo.price, an.worth)}` }));
    tool('care', 'mood', 'smiling-face', 'zooMoodTitle', () => moodPanel());
    tool('zoo', 'goals', 'bullseye', 'zooToolGoals', () => stats('goals'), claimable + dailyReady(zoo));
    tool('zoo', 'level', 'zoo-level', 'arLevel', () => b7.levelPanel(), 0, false);
    const nameTool = tool('zoo', 'name', 'pencil', 'arName', () => namePanel(), 0, false);
    nameTool.dataset.action = 'name-zoo';
    nameTool.dataset.named = zoo.name ? '1' : '0';
    if (zoo.name) nameTool.querySelector('.tool-name')!.textContent = zoo.name;
    tool('zoo', 'land', 'zoo-land', 'zooToolLand', () => startLand());
    tool('zoo', 'wardrobe', 'top-hat', 'wrOpen', () => openWardrobe(), 0, false);
    drawers.more.append(speedChip);
    tool('more', 'camera', 'camera', 'arCamera', () => setCamera(zooms.hidden), 0, false);
    // (the extras could only be found inside the animal book before)
    tool('more', 'extras', 'sparkles', 'b5Open', () => extrasPanel(panelCtx, b5Hooks), 0, false);
    const gfxTool = tool('more', 'gfx', gfxLevel() === 'normal' ? 'artist-palette' : 'leaf-fluttering-in-wind', gfxLevel() === 'normal' ? 'zooGfxNormal' : 'zooGfxLight', () => { gfxChip.click(); bars(); });
    gfxTool.dataset.gfx = gfxLevel();
    const tabs = h('div', { class: 'zoo-areas' }, ...AREAS.map((a) => {
      const b = button(`zoo-area ${area === a.id ? 'on' : ''}`.trim(), () => openArea(area === a.id ? null : a.id), pic(a.pic), h('span', { class: 'area-name' }, ui(a.word)), a.id === 'zoo' && claimable + dailyReady(zoo) ? h('span', { class: 'badge' }, String(claimable + dailyReady(zoo))) : a.id === 'animals' && unseenCards(zoo) ? h('span', { class: 'badge' }, String(unseenCards(zoo))) : null);
      b.dataset.area = a.id;
      b.setAttribute('aria-expanded', String(area === a.id));
      return b;
    }));
    const learn = button('farm-tool zoo-tool t-learn', () => { void say(t('zooToolLearn')); void save().then(() => go('/map')); }, pic('graduation-cap'), h('span', { class: 'tool-name' }, t('zooToolLearn')));
    learn.dataset.tool = 'learn';
    tabs.append(learn);
    for (const [id, d] of Object.entries(drawers)) d.hidden = id !== area;
    tools.append(...Object.values(drawers), tabs);
    tools.dataset.area = area ?? '';
    const mi = zoo.firstPen === 'on' ? undefined : currentMission(zoo);
    const pulse = mi ? MISSION_TOOL[mi.tool ?? ''] : undefined;
    if (pulse) pulseTool(pulse);
    starChip.classList.toggle('pulse', mi?.tool === 'stars');
    showHint();
    fpPulse();
    syncPins();
    b7.sync();
  }

  // ----- (restyle A) pins over the pens that need food, a clean-up or a vet -----

  const pinEls = new Map<string, { el: HTMLButtonElement; pin: Pin; at: string }>();
  const PIN_SAY: Record<Pin['kind'], 'raPinFood' | 'raPinClean' | 'raPinSick'> = { food: 'raPinFood', clean: 'raPinClean', sick: 'raPinSick' };
  /** Makes the pin buttons match the pens that need something now (called every so often, with the bars). */
  function syncPins(): void {
    const want = mode.type === 'play' ? pinsOf(zoo, L()) : [];
    const keep = new Set<string>();
    for (const pin of want) {
      const key = `${pin.ex}:${pin.kind}`;
      keep.add(key);
      const old = pinEls.get(key);
      if (old) { old.pin = pin; continue; }
      const el2 = button(`ra-pin pin-${pin.kind}`, () => {
        sfx('tap');
        selected = { type: 'exhibit', id: pin.ex };
        // (7a: the broom pin starts the cleaning game itself; the pen's card is a tap away on the pen)
        if (pin.kind === 'clean') { b7.cleanPen(pin.ex, () => exhibitCard(pin.ex)); return; }
        exhibitCard(pin.ex);
      }, h('span', { class: 'ra-pin-in' }, pic(PIN_PIC[pin.kind])));
      el2.dataset.pin = pin.kind;
      el2.dataset.ex = String(pin.ex);
      el2.setAttribute('aria-label', ui(PIN_SAY[pin.kind]));
      el2.hidden = true;
      pinLayer.append(el2);
      pinEls.set(key, { el: el2, pin, at: '' });
    }
    for (const [key, v] of pinEls) if (!keep.has(key)) { v.el.remove(); pinEls.delete(key); }
    placePins();
  }
  /** Puts each pin over its pen (every frame: the picture moves and zooms); a pin that would stick out of the picture is hidden. */
  function placePins(): void {
    if (!pinEls.size) return;
    const pad = 26;
    for (const v of pinEls.values()) {
      // the pin hangs over the top corner of the pen, so it never covers an animal inside
      let s = toScreen(cam, size, v.pin.x, v.pin.y);
      for (const [tx, ty] of v.pin.tiles) {
        const t = toScreen(cam, size, tx, ty);
        if (t.y < s.y) s = t;
      }
      const x = Math.round(s.x);
      const y = Math.round(s.y - 34 * cam.zoom);
      // (a pin that would hang over the helper's hint button, top left, is hidden: it must not cover it)
      const hide = x < pad || x > size.w - pad || y < 2 * pad + 8 || y > size.h - 8 || (x < 92 && y < 176);
      const at = hide ? 'h' : `${x},${y}`;
      if (at === v.at) continue;
      v.at = at;
      v.el.hidden = hide;
      if (!hide) v.el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
    }
  }

  const MISSION_TOOL: Record<string, string> = { plans: 'build', animals: 'animals', paths: 'path', comfort: 'build', staff: 'staff', price: 'price', name: 'name' };
  /** (areas) the five areas of the dock, each with one row of tools; `area` is the one whose row is open (the Build row to start with) */
  type Area = 'build' | 'animals' | 'care' | 'zoo' | 'more';
  const AREAS: Array<{ id: Area; pic: string; word: UiKey }> = [
    { id: 'build', pic: 'hammer-and-wrench', word: 'arBuild' }, { id: 'animals', pic: 'lion', word: 'arAnimals' }, { id: 'care', pic: 'zoo-keeper', word: 'arCare' },
    { id: 'zoo', pic: 'zoo-sign', word: 'arZoo' }, { id: 'more', pic: 'gear', word: 'arMore' },
  ];
  const AREA_OF: Record<string, Area> = { build: 'build', path: 'build', fence: 'build', move: 'build', erase: 'build', rotate: 'build', undo: 'build', redo: 'build', animals: 'animals', book: 'animals', album: 'animals', staff: 'care', price: 'care', mood: 'care', goals: 'zoo', level: 'zoo', name: 'zoo', land: 'zoo', wardrobe: 'zoo', camera: 'more', extras: 'more', gfx: 'more' };
  let area: Area | null = 'build';
  function openArea(a: Area | null): void {
    area = a;
    sfx('tap');
    bars();
  }
  /** Makes a tool pulse; a tool whose row is closed makes its area's tab pulse instead, so that the child finds it. */
  function pulseTool(id: string): void {
    const b = tools.querySelector<HTMLElement>(`[data-tool="${id}"]`);
    const a = AREA_OF[id];
    if (b && a === area) b.classList.add('pulse');
    else if (a) tools.querySelector<HTMLElement>(`.zoo-area[data-area="${a}"]`)?.classList.add('pulse');
    else b?.classList.add('pulse');
  }
  const SEASON_KEY: Record<0 | 1 | 2 | 3, SayKey> = { 0: 'zooSeason0', 1: 'zooSeason1', 2: 'zooSeason2', 3: 'zooSeason3' };
  const WEATHER_KEY: Record<Weather, SayKey> = { sun: 'zooWeatherSun', cloud: 'zooWeatherCloud', rain: 'zooWeatherRain', snow: 'zooWeatherSnow', leaves: 'zooWeatherLeaves', petals: 'zooWeatherPetals' };

  const SHAPE_KEY: Record<Shape, SayKey> = { line: 'zooShapeLine', ring: 'zooShapeRing', rect: 'zooShapeRect', free: 'zooShapeFree' };

  function brushSwatch(b: Brush): HTMLElement {
    if (b.type === 'path') return groundThumb({ path: b.kind }, 36);
    if (b.type === 'fence') return fenceThumb(b.kind, 36);
    if (b.type === 'ground') return groundThumb({ terrain: b.terrain }, 36);
    return pic('eraser', 'swatch-pic');
  }

  function doneButton(): HTMLButtonElement {
    const b = button('round mode-cancel', () => leaveMode(), icon('close'));
    b.dataset.action = 'mode-cancel';
    b.setAttribute('aria-label', lang() === 'af' ? 'Klaar' : 'Done');
    return b;
  }
  function undoButton(): HTMLButtonElement {
    const b = button('round mode-undo', () => undoLast(), icon('undo'));
    b.dataset.action = 'undo';
    b.setAttribute('aria-label', t('zooToolUndo'));
    return b;
  }
  /** The Rotate button (turns what is being placed, or the thing that is selected): the picture is mirrored, so a thing has two ways to face. */
  function rotateButton(): HTMLButtonElement {
    const b = button('pill act mode-rotate', () => rotateNow(), icon('rotate'), h('span', {}, t('zooToolRotate')));
    b.dataset.action = 'rotate';
    b.setAttribute('aria-label', t('zooToolRotate'));
    return b;
  }
  function rotateNow(): void {
    if (mode.type === 'movepen') {
      mv.turn();
      sfx('tap');
      bars();
      return;
    }
    if (mode.type === 'moveitem') {
      // the held thing turns like a thing being placed (a building goes round four ways, a thing in the scenery two); its middle stays put
      const sel = mode.sel;
      const it = sel?.type === 'item' ? zoo.items.find((o) => o.id === sel.id) : undefined;
      const def = it && ITEM.get(it.kind);
      if (!it || !def) { toast('zoo-no', pic('repeat-button', 'toast-pic'), ui('zooRotateFirst')); return; }
      const r = def.building ? nextFacing(mode.r) : mode.r ? 0 : 3;
      const f = swapsSides(r);
      const was = sizeOf(def, { f: mode.f });
      const now = sizeOf(def, { f });
      const at = mode.at ?? { x: it.x, y: it.y };
      mode = { ...mode, f, r, at: { x: at.x + Math.floor((was.w - now.w) / 2), y: at.y + Math.floor((was.h - now.h) / 2) } };
      sfx('tap');
      mvGhost();
      bars();
      return;
    }
    if (mode.type === 'place') {
      // a building goes round four ways, a thing in the scenery has two
      const it = ITEM.get(mode.kind)!;
      const r = it.building ? nextFacing(mode.r) : mode.r ? 0 : 3;
      const f = swapsSides(r);
      // (a turned thing keeps its middle where it was)
      const was = sizeOf(it, { f: mode.f });
      const now = sizeOf(it, { f });
      mode = { ...mode, f, r, x: mode.x + Math.floor((was.w - now.w) / 2), y: mode.y + Math.floor((was.h - now.h) / 2) };
      sfx('tap');
      updateGhost();
      bars();
      return;
    }
    const sel = selected?.type === 'item' ? selected : null;
    if (!sel) {
      toast('zoo-no', pic('repeat-button', 'toast-pic'), ui('zooRotateFirst'));
      return;
    }
    const r = rotateItem(zoo, sel.id);
    if (!r.ok) {
      sfx('tap');
      toast('zoo-no', pic('warning', 'toast-pic'), ui('zooCannotTurn'));
      return;
    }
    done(r, 'rotate');
    sfx('tap');
    touched();
    bars();
  }
  function leaveMode(): void {
    mode = { type: 'play' };
    mv.cancel();
    mvDrag = null;
    mvHold = null;
    clearTimeout(holdTimer);
    ghost = null;
    preview = null;
    stroke = null;
    panOnly = false;
    bars();
  }
  function undoLast(): void {
    const r = hist.undo();
    if (!r.ok) {
      toast('zoo-no', pic('zoo-undo', 'toast-pic'), t(r.why === 'stale' ? 'zooCannotUndo' : 'zooNothingToUndo'));
      bars();
      return;
    }
    touched();
    sfx('tap');
    bars();
  }
  function redoLast(): void {
    const r = hist.redo();
    if (!r.ok) {
      if (r.why === 'nothing') toast('zoo-no', pic('zoo-redo', 'toast-pic'), t('zooNothingToRedo'));
      else fail(r.why);
      bars();
      return;
    }
    touched();
    sfx('build');
    afterAction();
  }

  // ----- the animal book: new pages and the stickers for them -----

  let pages = bookCount(zoo).have;
  function bookTick(): void {
    const n = bookCount(zoo).have;
    if (n > pages) {
      toast('zoo-yes', pic('open-book', 'toast-pic'), t('zooBookNewPage'), h('small', {}, `${n}/${bookCount(zoo).total}`));
      void say(t('zooBookNewPage'));
    }
    pages = n;
    for (const won of giveBookStickers(p, zoo)) {
      toast('zoo-yes sticker-won', stickerArt(won.sticker, 'toast-sticker'), h('strong', {}, t('zooBookStickerWon')));
      touched();
      void saveProfile(p);
    }
  }

  // ----- the hints for the first visit -----

  const HINTS: Array<{ id: string; text: SayKey; when: () => boolean }> = [
    { id: 'welcome', text: 'zooHintWelcome', when: () => true },
    { id: 'fence', text: 'zooHintFence', when: () => L().exhibits.length === 0 && zoo.animals.length === 0 },
    { id: 'animal', text: 'zooHintAnimal', when: () => L().exhibits.length > 0 && zoo.animals.length === 0 },
    { id: 'water', text: 'zooHintWater', when: () => zoo.animals.length > 0 && L().exhibits.some((e) => animalsIn(zoo, L(), e).length > 0 && (e.shelters === 0 || !e.water)) },
    { id: 'path', text: 'zooHintPath', when: () => zoo.animals.length > 0 && L().exhibits.some((e) => animalsIn(zoo, L(), e).length > 0 && (L().views.get(e.id)?.length ?? 0) === 0) },
    { id: 'gate', text: 'zooHintGate', when: () => zoo.animals.length > 0 && L().exhibits.some((e) => animalsIn(zoo, L(), e).length > 0 && e.open.length === 0) },
    { id: 'toilet', text: 'zooHintToilet', when: () => zoo.stats.guestsTotal >= 3 && !zoo.items.some((i) => ITEM.get(i.kind)?.tag === 'toilet') },
    { id: 'food', text: 'zooHintFood', when: () => zoo.stats.guestsTotal >= 6 && !zoo.items.some((i) => ['food', 'snack', 'drink'].includes(ITEM.get(i.kind)?.tag ?? '')) },
    { id: 'staff', text: 'zooHintStaff', when: () => zoo.animals.length > 0 && zoo.staff.length === 0 && zoo.day >= 2 },
    { id: 'price', text: 'zooHintPrice', when: () => zoo.stats.guestsTotal >= 8 },
    { id: 'sick', text: 'zooHintSick', when: () => zoo.animals.some((a) => a.ill) },
    { id: 'learn', text: 'zooHintLearn', when: () => zoo.dollars < 80 && zoo.animals.length > 0 },
    { id: 'more', text: 'zooHintMore', when: () => zoo.bestStars >= 2 },
  ];
  /** the hints that the missions already say (so the banner does not say the same twice) */
  const MISSION_HINTS = new Set(['fence', 'animal', 'path', 'toilet', 'food', 'staff', 'price']);
  let hintShown: string | null = null;
  function showMission(m: Mission): void {
    if (hintShown === `m-${m.id}` && !banner.hidden) return;
    hintShown = `m-${m.id}`;
    banner.hidden = false;
    const [n, all] = missionCount(zoo);
    const go1 = button('pill act primary', () => showMe(m), icon('check'), h('span', {}, t('zooMiShow')));
    go1.dataset.action = 'mission-show';
    const later = button('pill act', () => { zoo.hints.push(`skip-${m.id}`); hintShown = null; touched(); bars(); }, h('span', {}, t('zooMiLater')));
    later.dataset.action = 'mission-later';
    const skip = button('pill act', () => { skipMissions(zoo); hintShown = null; touched(); bars(); }, h('span', {}, t('zooMiSkipAll')));
    skip.dataset.action = 'mission-skip';
    banner.replaceChildren(pic('light-bulb', 'hint-pic'), h('span', { class: 'hint-text' }, h('small', { class: 'mission-count' }, `${t('zooMission')} ${n + 1}/${all} · +${money(m.dollars)}`), h('br'), t(m.say)), speaker(() => t(m.say)), go1, later, skip);
    banner.dataset.hint = `mission`;
    banner.dataset.mission = m.id;
    void say(t(m.say));
  }
  /** "Show me": opens the tool that the mission is about */
  function showMe(m: Mission): void {
    sfx('tap');
    if (m.tool === 'name') namePanel();
    else if (m.tool === 'plans') buildMenu('plans');
    else if (m.tool === 'animals') buildMenu('animals');
    else if (m.tool === 'paths') buildMenu('paths');
    else if (m.tool === 'comfort') buildMenu('comfort');
    else if (m.tool === 'price') pricePanel();
    else if (m.tool === 'staff') staffPanel();
    else if (m.tool === 'stars') starPanel();
  }
  /** the meerkat's card for the first pen: the step, six ticks, a speaker and Skip */
  function showFirstPen(): void {
    const step = fpCurrent(zoo);
    if (!step) { banner.hidden = true; return; }
    const text = t(step.say);
    const key = `fp-${step.id}-${fpDone(zoo).join('')}`;
    if (hintShown === key && !banner.hidden) return;
    const fresh = hintShown !== key;
    hintShown = key;
    banner.hidden = false;
    banner.replaceChildren(...firstPenCard(zoo, text, {
      onSkip: () => { fpSkip(zoo); hintShown = null; sfx('tap'); touched(); fpPulse(); bars(); setTimeout(flushToasts, 800); },
      onSay: () => void say(text),
    }, pic('light-bulb', 'hint-pic')));
    banner.dataset.hint = 'first-pen';
    banner.dataset.step = step.id;
    banner.classList.add('fp-banner');
    if (fresh) void say(text);
  }
  function showHint(): void {
    banner.classList.remove('fp-banner');
    if (mode.type !== 'play' || open) {
      banner.hidden = true;
      return;
    }
    if (zoo.firstPen === 'on') return showFirstPen();
    const mi = zoo.hints.includes('welcome') ? currentMission(zoo) : null;
    if (mi) return showMission(mi);
    const next = HINTS.find((x) => !zoo.hints.includes(x.id) && x.when() && !(!zoo.noMissions && MISSION_HINTS.has(x.id)));
    if (!next) {
      banner.hidden = true;
      hintShown = null;
      return;
    }
    if (hintShown === next.id && !banner.hidden) return;
    hintShown = next.id;
    banner.hidden = false;
    const ok = button('pill act primary', () => {
      zoo.hints.push(next.id);
      if (next.id === 'welcome') zoo.welcomed = true;
      hintShown = null;
      touched();
      bars();
    }, icon('check'), h('span', {}, t('zooGotIt')));
    ok.dataset.action = 'hint-ok';
    banner.replaceChildren(pic('light-bulb', 'hint-pic'), h('span', { class: 'hint-text' }, t(next.text)), speaker(() => t(next.text)), ok);
    banner.dataset.hint = next.id;
    void say(t(next.text));
  }

  // ----- the build menu -----

  function buildMenu(start: Cat = 'animals'): void {
    // (in the first pen the Build tool opens on the part that the guide is about)
    const fs = zoo.firstPen === 'on' ? fpCurrent(zoo) : null;
    if (fs && fs.tool === 'build' && start === 'plans') start = fs.tab as Cat;
    let cat: Cat = start;
    let group = 'all';
    let cont = 'all';
    const tabs = h('div', { class: 'tabs zoo-tabs' });
    const body = h('div', { class: 'zoo-menu-body' });
    // (restyle A) the cards this child has not looked at yet get a NEW mark; the counters say how many kinds are owned
    const seen0 = seenCards(p.id);
    const shown: string[] = [];
    const ownedOf = (id: string): number => zoo.items.filter((i) => i.kind === id).length + zoo.animals.filter((a) => a.sp === id).length;
    const adorn = (c: HTMLElement, id: string, stars: number, owned = ownedOf(id)): HTMLElement => {
      shown.push(id);
      if (isNewCard(seen0, id, stars, zoo.stars, owned)) {
        c.classList.add('is-new');
        c.dataset.new = '1';
        c.append(h('span', { class: 'ra-new' }, ui('raNew')));
      }
      if (owned > 0) c.append(h('span', { class: 'ra-have', title: ui('raOwnedN', { n: owned }) }, `×${owned}`));
      return c;
    };
    const ownedBar = (): Node | null => {
      let have = 0;
      let all = 0;
      if (cat === 'animals') { have = new Set(zoo.animals.map((a) => a.sp)).size; all = SPECIES.length; }
      else if (['habitat', 'toys', 'food', 'shops', 'comfort', 'fun', 'scenery'].includes(cat)) { const list = itemsOf(cat); all = list.length; have = list.filter((i) => ownedOf(i.id) > 0).length; }
      else return null;
      return h('div', { class: 'ra-ownedbar' }, h('span', { class: 'ra-owned', 'data-have': have, 'data-all': all }, ui('raOwned', { n: have, all })), h('small', {}, ui('raDragHelp')));
    };
    const draw = () => {
      tabs.replaceChildren(...DRAWER_TABS.map((c) => {
        const b = button(`tab zoo-tab ${c === cat ? 'on' : ''}`.trim(), () => {
          cat = c;
          group = 'all';
          cont = 'all';
          draw();
        }, pic(CAT_ICON[c]), h('span', { class: 'tab-name' }, TAB_WORD[c] ? ui(TAB_WORD[c]!) : CAT_NAME[c][lang()]));
        b.dataset.cat = c;
        b.setAttribute('aria-label', TAB_WORD[c] ? ui(TAB_WORD[c]!) : CAT_NAME[c][lang()]);
        return b;
      }));
      body.replaceChildren(...content());
      body.scrollTop = 0;
      markSeen(p.id, shown);
      shown.length = 0;
      fpPulse();
    };
    const lockedCard = (id: string, title: string, stars: number, price: number, face: Node): HTMLElement => {
      const cost = researchPrice(price);
      const lock = b7.lockLabel(id, stars);
      const c = button('shop-card zoo-card level', () => {
        void say([title, t('zooNeedsStars')]);
        askResearch(id, title, stars, price);
      }, h('span', { class: 'ra-face' }, face, h('span', { class: 'ra-lock', 'data-level': lock.level ?? stars }, pic('locked'), h('b', {}, String(lock.level ?? stars)))), h('span', { class: 'shop-name' }, title), h('span', { class: 'price locked', 'data-lock': lock.level !== null ? 'level' : 'stars' }, pic('locked'), lock.text, h('small', {}, ` · ${money(cost)}`)));
      c.dataset.kind = id;
      c.dataset.locked = '1';
      return c;
    };
    const content = (): Node[] => {
      if (cat === 'animals') {
        const groups = ['all', ...ANIMAL_KINDS];
        const chips = h('div', { class: 'zoo-groups' }, h('span', { class: 'zoo-groups-name' }, ui('zuxKind')), ...groups.map((gr) => {
          const b = button(`pill act ${gr === group ? 'on' : ''}`.trim(), () => {
            group = gr;
            draw();
          }, gr === 'all' ? t('zooAll') : ui(ANIMAL_KIND_WORD[gr as AnimalKind]));
          b.dataset.group = gr;
          return b;
        }));
        const conts = ['all', ...CONTINENTS.filter((c) => SPECIES.some((s) => s.continent === c))];
        const contChips = h('div', { class: 'zoo-groups zoo-conts' }, h('span', { class: 'zoo-groups-name' }, ui('zuxLives')), ...conts.map((co) => {
          const b = button(`pill act ${co === cont ? 'on' : ''}`.trim(), () => {
            cont = co;
            draw();
          }, co === 'all' ? t('zooAll') : t(CONT_KEY[co] ?? 'zooAll'));
          b.dataset.continent = co;
          return b;
        }));
        const list = SPECIES.filter((s) => (group === 'all' || kindOf(s) === group) && (cont === 'all' || s.continent === cont)).sort((a, b) => a.stars - b.stars || a.price - b.price);
        const house = houser(zoo);
        const grid = h('div', { class: 'card-grid zoo-grid' }, ...list.map((s) => {
          if (!isOpen(zoo, s.id, s.stars)) return lockedCard(s.id, spName(s), s.stars, s.price, speciesThumb(s));
          // (needs batch) a tap on the card opens "This animal needs" first (what its pen must have, and a ready pen in one tap); a drag still buys it straight away
          const c = button(`shop-card zoo-card ${zoo.dollars < s.price ? 'short' : 'ok'}`, () => {
            close();
            needsUi.speciesPanel(s.id);
            fpPulse();
          }, speciesThumb(s), h('span', { class: 'shop-name' }, spName(s)), h('span', { class: `price ${zoo.dollars < s.price ? 'short' : ''}`.trim(), 'data-price': s.price }, money(s.price)), needsPreview(s, house(s)));
          c.dataset.kind = s.id;
          dragCard(c, { animal: s.id });
          return adorn(c, s.id, s.stars);
        }));
        const fossil = group === 'prehistoric' ? [h('p', { class: 'panel-note zoo-fossil' }, t('zooFossilBanner'))] : [];
        return [ownedBar(), chips, contChips, ...fossil, grid].filter((n): n is Node => Boolean(n));
      }
      if (cat === 'plans') {
        return [h('p', { class: 'panel-note' }, t('zooPlansHelp')), h('div', { class: 'card-grid zoo-grid zoo-plans' }, ...PLANS.map((pl) => {
          const sp = speciesOf(pl.sample) ?? SPECIES[0];
          const face = planThumb(pl, sp);
          if (!isOpen(zoo, `plan-${pl.id}`, pl.stars)) return lockedCard(`plan-${pl.id}`, name(pl), pl.stars, 100 * (pl.stars + 1), face);
          const c = button('shop-card zoo-card ok zoo-plan', () => {
            void say([name(pl), pl.about[lang()]]);
            close();
            startPlan(pl.id);
          }, face, h('span', { class: 'shop-name' }, name(pl)), h('small', { class: 'about' }, pl.about[lang()]), h('small', { class: 'upkeep' }, `${ui('zuxPlanSize', { n: pl.min })} · ${ui('zuxPlanFor', { name: spName(sp) })}`));
          c.dataset.plan = pl.id;
          c.dataset.kind = pl.id;
          return adorn(c, `plan-${pl.id}`, pl.stars, 0);
        }))];
      }
      if (cat === 'paths') return [cards(PATHS.map((x) => ({ id: x.id, title: name(x), price: x.price, stars: x.stars, face: groundThumb({ path: x.id }), pick: () => startBrush({ type: 'path', kind: x.id }, ['line', 'free']) })), 'path')];
      if (cat === 'fences') {
        const gate = (f: (typeof FENCES)[number]) => ({ id: `gate-${f.id}`, title: `${t('zooGate')}: ${name(f)}`, price: f.price * 2, stars: f.stars, face: fenceThumb(f.id, 84, true), pick: () => startBrush({ type: 'fence', kind: f.id, gate: true }, ['free']) });
        return [cards([...FENCES.map((f) => ({ id: f.id, title: name(f), price: f.price, stars: f.stars, face: fenceThumb(f.id), pick: () => startBrush({ type: 'fence', kind: f.id }, ['ring', 'line'], 'ring') })), ...FENCES.map(gate)], 'fence')];
      }
      if (cat === 'ground') return [cards(GROUNDS.map((x) => ({ id: x.id, title: name(x), price: x.price, stars: x.stars, face: groundThumb({ terrain: x.id }), pick: () => startBrush({ type: 'ground', terrain: x.id }, ['rect', 'free'], 'rect') })), 'ground')];
      if (cat === 'staff') {
        close();
        queueMicrotask(staffPanel);
        return [];
      }
      if (cat === 'land') {
        close();
        queueMicrotask(startLand);
        return [];
      }
      return [ownedBar(), ...(cat === 'toys' ? [h('p', { class: 'panel-note b3-toys-help' }, ui('b3ToysHelp'))] : []), h('div', { class: 'card-grid zoo-grid' }, ...itemsOf(cat).map((it) => {
        if (!isOpen(zoo, it.id, it.stars)) return lockedCard(it.id, name(it), it.stars, it.price, itemThumb(it));
        const c = button(`shop-card zoo-card ${zoo.dollars < it.price ? 'short' : 'ok'}`, () => {
          void say(name(it));
          close();
          startPlace(it.id);
        }, itemThumb(it), h('span', { class: 'shop-name' }, name(it)), h('span', { class: `price ${zoo.dollars < it.price ? 'short' : ''}`.trim(), 'data-price': it.price }, money(it.price)), it.upkeep ? h('small', { class: 'upkeep' }, ui('zuxUpkeep', { n: money(it.upkeep) })) : null, cat === 'toys' ? toyHint(zoo, it.id) : null, b7b.shopNote(it));
        c.dataset.kind = it.id;
        dragCard(c, { item: it.id });
        return adorn(c, it.id, it.stars);
      }))].filter((n): n is Node => Boolean(n));
    };
    const cards = (list: Array<{ id: string; title: string; price: number; stars: number; face: Node; pick: () => void }>, kindName: string): HTMLElement =>
      h('div', { class: 'card-grid zoo-grid' }, ...list.map((x) => {
        const unlocked = (x.stars <= starsFor(zoo) && levelOpen(zoo, x.id, x.stars)) || zoo.unlocked.includes(x.id);
        if (!unlocked) return lockedCard(x.id, x.title, x.stars, x.price * 20, x.face);
        const c = button(`shop-card zoo-card ok`, () => {
          void say(x.title);
          close();
          x.pick();
        }, x.face, h('span', { class: 'shop-name' }, x.title), h('span', { class: 'price' }, `${money(x.price)}/${t('zooTile')}`));
        c.dataset.kind = x.id;
        c.dataset.type = kindName;
        return adorn(c, x.id, x.stars, 0);
      }));
    panel('zoo-menu', t('zooToolBuild'), t('zooToolBuild'), tabs, body);
    draw();
  }

  const GROUP_KEY: Record<string, SayKey> = {
    africa: 'zooGrAfrica', asia: 'zooGrAsia', europe: 'zooGrEurope', oceania: 'zooGrOceania', americas: 'zooGrAmericas', polar: 'zooGrPolar', ocean: 'zooGrOcean', birds: 'zooGrBirds', reptiles: 'zooGrReptiles', prehistoric: 'zooGrPrehistoric',
  };

  const CONT_KEY: Record<string, SayKey> = {
    africa: 'zooCoAfrica', asia: 'zooCoAsia', europe: 'zooCoEurope', 'north-america': 'zooCoNorthAmerica', 'south-america': 'zooCoSouthAmerica', oceania: 'zooCoOceania',
    antarctica: 'zooCoAntarctica', arctic: 'zooCoArctic', ocean: 'zooCoOcean', world: 'zooCoWorld',
  };

  function askResearch(id: string, title: string, stars: number, price: number): void {
    const cost = researchPrice(price);
    const yes = button(`pill primary big ${zoo.dollars < cost ? 'dim' : ''}`.trim(), () => {
      const r = research(zoo, id, price);
      if (!r.ok) return fail(r.why);
      touched();
      close();
      sfx('win');
      bars();
      toast('zoo-yes', pic('unlocked', 'toast-pic'), `${title} ✓`);
    }, pic('unlocked'), h('span', {}, `${t('zooResearch')} ${money(cost)}`));
    yes.dataset.action = 'research';
    panel('zoo-ask', title, [title, t('zooResearchAsk')], h('p', { class: 'panel-note' }, b7.lockLabel(id, stars).level !== null ? ui('b7aNeedsLevel', { n: b7.lockLabel(id, stars).level! }) : `${t('zooNeedsStars')} ★${stars}`), h('p', { class: 'panel-note' }, t('zooResearchAsk')), yes);
  }

  // ----- tools: brushes, placing, animals, land -----

  function startBrush(b: Brush, shapes: Shape[] = ['free', 'rect'], shape: Shape = shapes[0]): void {
    if (b.type === 'erase') shapes = ['free', 'rect'];
    mode = { type: 'brush', brush: b, shape: b.type === 'erase' ? 'free' : shape, shapes };
    ghost = null;
    preview = null;
    selected = null;
    bars();
  }
  function startPlan(id: string): void {
    mode = { type: 'plan', id };
    ghost = null;
    preview = null;
    selected = null;
    hook().zooPreview = { n: 0, cost: 0, why: null };
    bars();
  }
  function startPlace(kind: string, exId?: number): void {
    const it = ITEM.get(kind)!;
    let c = tileAt(cam, size, size.w / 2, size.h / 2);
    // (a new thing faces the way it would in the front view: in a turned view its door is turned back, so that it shows on the same side of the picture)
    const k = turnNow();
    const r0 = it.building ? (4 - k) % 4 : k % 2 === 1 ? 3 : 0;
    const f0 = swapsSides(r0);
    // (needs batch) a thing for one pen: the ghost starts on a free tile of that pen, and the picture moves to show it
    const ex = exId !== undefined ? L().exhibits[exId] : undefined;
    if (ex && ex.tiles.length) {
      const fp = sizeOf(it, { f: f0 });
      const spot = ex.tiles.find(([x, y]) => !canPlace(zoo, kind, x, y, f0)) ?? ex.tiles[Math.floor(ex.tiles.length / 2)];
      c = { x: spot[0], y: spot[1] };
      const m = isoOf(c.x + fp.w / 2, c.y + fp.h / 2);
      cam = { ...cam, x: cam.x + (m.x - cam.x) * 0.8, y: cam.y + (m.y - cam.y) * 0.8 };
    }
    mode = { type: 'place', kind, x: c.x, y: c.y, f: f0, r: r0 };
    selected = null;
    updateGhost();
    bars();
  }
  function startAnimal(sp: string): void {
    mode = { type: 'animal', sp };
    selected = null;
    ghost = null;
    bars();
  }
  function startLand(): void {
    mode = { type: 'land' };
    selected = null;
    bars();
  }
  function updateGhost(): void {
    if (mode.type !== 'place') return;
    const it = ITEM.get(mode.kind)!;
    const fp = sizeOf(it, { f: mode.f });
    ghost = { x: mode.x, y: mode.y, w: fp.w, h: fp.h, ok: !canPlace(zoo, mode.kind, mode.x, mode.y, mode.f) && zoo.dollars >= it.price, kind: mode.kind, turned: mode.f, r: mode.r };
  }
  function commitPlace(): void {
    if (mode.type !== 'place') return;
    const it = ITEM.get(mode.kind)!;
    const { kind, x, y, f, r: turn } = mode;
    const fp = sizeOf(it, { f });
    const r = place(zoo, kind, x, y, f, turn);
    done(r, name(it), { x: x + fp.w / 2, y: y + fp.h / 2 }, () => place(zoo, kind, x, y, f, turn));
    // (once it stands there the ghost goes: a half see-through copy and a green or red patch over the new thing look like it is not real)
    if (r.ok) ghost = null; else updateGhost();
    bars();
  }

  // ----- (restyle A) drag a shop card into the zoo (or tap it, as before) -----

  /**
   * A card of the drawer that can also be dragged out to the zoo: a drag to the left (out of the drawer) closes the drawer, a thing follows the finger as
   * the ghost (and is placed with the green button), an animal is bought where it is let go (on a pen). A plain tap is the old click.
   */
  function dragCard(card: HTMLElement, what: { item: string } | { animal: string }): void {
    card.style.touchAction = 'pan-y';
    card.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      const sx = e.clientX;
      const sy = e.clientY;
      const pid = e.pointerId;
      const drawer = card.closest('.zoo-menu');
      const sheet = Boolean(drawer) && window.matchMedia('(max-width: 40rem)').matches;
      let chip: HTMLElement | null = null;
      let dragging = false;
      const follow = (x: number, y: number): void => {
        if (chip) { chip.style.left = `${x}px`; chip.style.top = `${y}px`; }
        if (!('item' in what) || mode.type !== 'place') return;
        const r = canvas.getBoundingClientRect();
        const tl = tileAt(cam, size, x - r.left, y - r.top);
        const fp = sizeOf(ITEM.get(what.item)!, { f: mode.f });
        mode = { ...mode, x: tl.x - Math.floor((fp.w - 1) / 2), y: tl.y - Math.floor((fp.h - 1) / 2) };
        updateGhost();
      };
      const move = (ev: PointerEvent): void => {
        if (ev.pointerId !== pid) return;
        if (!dragging) {
          const dx = ev.clientX - sx;
          const dy = ev.clientY - sy;
          const edge = drawer ? drawer.getBoundingClientRect() : null;
          // out of the drawer (left of it; above the sheet on a phone), or a sideways swipe (a card scrolls up and down, so sideways is a drag)
          const out = edge ? (sheet ? ev.clientY < edge.top : ev.clientX < edge.left) : false;
          const along = (sheet ? Math.abs(dx) > 18 : -dx > 18) && Math.abs(dy) < 1.2 * Math.abs(dx);
          if (!out && !(along && Math.hypot(dx, dy) > 28)) return;
          dragging = true;
          chip = h('div', { class: 'ra-dragchip' }, ...(card.querySelector('canvas') ? [thumb((gg) => { const src = card.querySelector('canvas') as HTMLCanvasElement; gg.drawImage(src, 0, 0, 56, 56); }, 56)] : []));
          document.body.append(chip);
          close();
          if ('item' in what) startPlace(what.item);
          else startAnimal(what.animal);
        }
        ev.preventDefault();
        follow(ev.clientX, ev.clientY);
      };
      const end = (ev: PointerEvent): void => {
        if (ev.pointerId !== pid) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        if (!dragging) return;
        chip?.remove();
        const r = canvas.getBoundingClientRect();
        const inside2 = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (ev.type === 'pointerup' && 'animal' in what && inside2) tap(ev.clientX - r.left, ev.clientY - r.top);
        else if ('item' in what) follow(ev.clientX, ev.clientY);
        bars();
      };
      window.addEventListener('pointermove', move, { passive: false });
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
    });
  }

  // ----- fingers -----

  const pointers = new Map<number, { x: number; y: number }>();
  /** (needs batch) a finger that holds a thing in Move mode: the tile it took it at and where the thing hung then; and the timer of a long hold in play */
  let mvHold: { pid: number; tile: { x: number; y: number }; at: { x: number; y: number } | null } | null = null;
  let holdTimer = 0;
  let start: { x: number; y: number } | null = null;
  let moved = false;
  let pinch: { dist: number } | null = null;
  let stroke: { a: { x: number; y: number }; b: { x: number; y: number }; tiles: Map<string, [number, number]> } | null = null;
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  function strokeTiles(): Array<[number, number]> {
    if (stroke && mode.type === 'plan') {
      const r = planRect(stroke.a, stroke.b);
      const out: Array<[number, number]> = [];
      for (let x = r.x0; x <= r.x1; x++) for (let y = r.y0; y <= r.y1; y++) out.push([x, y]);
      return out;
    }
    if (!stroke || mode.type !== 'brush') return [];
    const { a, b } = stroke;
    const cap = (list: Array<[number, number]>) => list.slice(0, 1600);
    if (mode.shape === 'line') return lineTiles(a, b);
    if (mode.shape === 'ring') return cap(ringTiles(a, b));
    if (mode.shape === 'rect') {
      const out: Array<[number, number]> = [];
      for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++) for (let y = Math.min(a.y, b.y); y <= Math.max(a.y, b.y); y++) out.push([x, y]);
      return cap(out);
    }
    return [...stroke.tiles.values()];
  }
  function updatePreview(): void {
    if (mode.type === 'plan' && stroke) {
      const r = planRect(stroke.a, stroke.b);
      const q = quotePlan(zoo, mode.id, r);
      preview = { tiles: strokeTiles(), ok: !q.why && q.cost <= zoo.dollars };
      hook().zooPreview = { n: q.tiles, cost: q.cost, why: q.why };
      return;
    }
    if (mode.type !== 'brush' || !stroke) {
      preview = null;
      return;
    }
    const tiles = strokeTiles();
    const q = quote(zoo, mode.brush, tiles);
    const onPath = mode.brush.type === 'fence' && tiles.some(([x, y]) => zoo.paths[`${x},${y}`]);
    preview = { tiles: tiles.filter(([x, y]) => quote(zoo, mode.type === 'brush' ? mode.brush : { type: 'erase' }, [[x, y]]).n > 0 || false), ok: q.cost <= zoo.dollars && !onPath };
    if (!preview.tiles.length) preview = { tiles, ok: false };
    hook().zooPreview = { n: q.n, cost: q.cost };
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    const pt = local(e);
    pointers.set(e.pointerId, pt);
    if (pointers.size === 1) {
      start = pt;
      moved = false;
      if ((mode.type === 'brush' || mode.type === 'plan') && !panOnly) {
        const tl = tileAt(cam, size, pt.x, pt.y);
        stroke = { a: tl, b: tl, tiles: new Map([[`${tl.x},${tl.y}`, [tl.x, tl.y]]]) };
        updatePreview();
      }
      // a lifted pen follows the finger when it is touched on the pen itself (a touch beside it pans the view, a tap puts the middle of the pen there)
      if (mode.type === 'movepen' && !panOnly) {
        const tl = tileAt(cam, size, pt.x, pt.y);
        mvDrag = mv.covers(tl.x, tl.y) ? { tile: tl, spot: mv.spot() } : null;
      }
      // (needs batch) a finger on a thing or an animal: in Move mode it is picked up at once and follows the finger; in play a long hold does the same
      clearTimeout(holdTimer);
      mvHold = null;
      if (mode.type === 'moveitem') {
        const m = movableAt(pt.x, pt.y, Boolean(mode.sel));
        if (m && (!mode.sel || sameSel(m, mode.sel) || (m.type === 'item' && mode.at === null))) { if (!mode.sel || !sameSel(m, mode.sel)) pickUp(m); mvHold = { pid: e.pointerId, tile: tileAt(cam, size, pt.x, pt.y), at: mode.type === 'moveitem' ? mode.at ?? homeOf(zoo, m) : null }; }
      } else if (mode.type === 'play' && !open) {
        const pid = e.pointerId;
        holdTimer = window.setTimeout(() => {
          if (moved || pointers.size !== 1 || !start || !pointers.has(pid)) return;
          const m = movableAt(pt.x, pt.y);
          if (!m || m.type === 'path') return;
          startMoveMode(m, true);
          mvHold = { pid, tile: tileAt(cam, size, pt.x, pt.y), at: homeOf(zoo, m) };
          sfx('tap');
        }, 450);
      }
    } else if (pointers.size === 2) {
      stroke = null;
      preview = null;
      clearTimeout(holdTimer);
      mvHold = null;
      const [a, b] = [...pointers.values()];
      pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y) };
      moved = true;
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const pt = local(e);
    pointers.set(e.pointerId, pt);
    if (pointers.size >= 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      cam = zoomAt(cam, size, (a.x + b.x) / 2, (a.y + b.y) / 2, dist / Math.max(1, pinch.dist));
      pinch.dist = dist;
      cam = pan(cam, (pt.x - prev.x) / 2, (pt.y - prev.y) / 2);
      return;
    }
    if (mvDrag && mode.type === 'movepen') {
      const tl = tileAt(cam, size, pt.x, pt.y);
      if (moved || Math.hypot(pt.x - (start?.x ?? pt.x), pt.y - (start?.y ?? pt.y)) >= 9) {
        moved = true;
        mv.dragFrom(mvDrag.spot, tl.x - mvDrag.tile.x, tl.y - mvDrag.tile.y);
        bars();
      }
      return;
    }
    // (needs batch) the held thing follows the finger (the ghost moves by whole tiles from where the finger took it)
    if (mvHold && mvHold.pid === e.pointerId && mode.type === 'moveitem' && mode.sel) {
      const tl = tileAt(cam, size, pt.x, pt.y);
      if (moved || Math.hypot(pt.x - (start?.x ?? pt.x), pt.y - (start?.y ?? pt.y)) >= 9) {
        moved = true;
        const base = mvHold.at ?? homeOf(zoo, mode.sel) ?? tl;
        mode = { ...mode, at: { x: base.x + tl.x - mvHold.tile.x, y: base.y + tl.y - mvHold.tile.y }, drag: true };
        mvGhost();
        bars();
      }
      return;
    }
    if (!moved && start && Math.hypot(pt.x - start.x, pt.y - start.y) >= 9) { clearTimeout(holdTimer); }
    if (stroke && (mode.type === 'brush' || mode.type === 'plan')) {
      const tl = tileAt(cam, size, pt.x, pt.y);
      stroke.b = tl;
      stroke.tiles.set(`${tl.x},${tl.y}`, [tl.x, tl.y]);
      moved = true;
      updatePreview();
      return;
    }
    if (!start) return;
    if (!moved && Math.hypot(pt.x - start.x, pt.y - start.y) < 9) return;
    moved = true;
    cam = pan(cam, pt.x - prev.x, pt.y - prev.y);
  });
  const lift = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    const pt = local(e);
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0 && start) {
      const was = moved;
      mvDrag = null;
      start = null;
      clearTimeout(holdTimer);
      // (needs batch) a dragged thing is let go: where it can stand it is put down at once, else it hangs there (red) and the bar says why
      if (mvHold && mode.type === 'moveitem') {
        const dragged = mode.drag && was;
        mvHold = null;
        mode = { ...mode, drag: false };
        if (dragged) { if (mode.sel && mvWhy() === null) commitMoveItem(); else bars(); return; }
      }
      if (stroke && mode.type === 'plan') {
        const id = mode.id;
        const a = stroke.a;
        const b = stroke.b;
        stroke = null;
        preview = null;
        if (!was) { /* a tap: a one-tile block, which is too small and says so */ }
        const r = buildPlan(zoo, id, a, b);
        if (done(r, id, { x: a.x + 0.5, y: a.y + 0.5 }, () => buildPlan(zoo, id, a, b))) {
          toast('zoo-yes', pic('zoo-pen', 'toast-pic'), t('zooPlanBuilt'));
          void say(t('zooPlanBuilt'));
          leaveMode();
        }
        return;
      }
      if (stroke && mode.type === 'brush') {
        const tiles = strokeTiles();
        const b = mode.brush;
        stroke = null;
        preview = null;
        const first = tiles[0] ?? [0, 0];
        const reach = b.type === 'erase' ? reachNow(zoo) : null;
        const r = paint(zoo, b, tiles);
        done(r, brushId(b), { x: first[0] + 0.5, y: first[1] + 0.5 }, () => paint(zoo, b, tiles));
        // erasing a path may leave a pen or a building with no way to it: say so, gently (nothing is taken from the child)
        if (reach && r.ok && (cutOff(reach, zoo).pens || cutOff(reach, zoo).things)) toast('zoo-warn', pic('zoo-path', 'toast-pic'), t('zooCutOff'));
        return;
      }
      if (!was) tap(pt.x, pt.y);
    }
  };
  canvas.addEventListener('pointerup', lift);
  canvas.addEventListener('pointercancel', (e) => {
    pointers.delete(e.pointerId);
    pinch = null;
    start = null;
    stroke = null;
    preview = null;
    clearTimeout(holdTimer);
    mvHold = null;
    if (mode.type === 'moveitem') { mode = { ...mode, drag: false }; bars(); }
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const pt = local(e as unknown as PointerEvent);
    cam = zoomAt(cam, size, pt.x, pt.y, Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  // ----- tapping things -----

  /**
   * Where an animal that swims in a tank is, in the picture's own tile frame (the swimming is worked out for the picture: in a turned view, for the
   * turned copy of the zoo), or null when it is not in a tank.
   */
  function tankSpot(a: ZooAnimal): { x: number; y: number; z: number; up: number } | null {
    if (turnNow() === 0) return tankSpotFor(tankEnv, zoo, L(), a, t0);
    const tv = turnedView(zoo);
    const va = tv.zoo.animals.find((q) => q.id === a.id);
    return va ? tankSpotFor(tankEnv, tv.zoo, tv.L, va, t0) : null;
  }
  /** The thing under a screen point: animals, staff, guests, then things and enclosures (`things`: the people are looked past, for the Move mode). */
  function pick(px: number, py: number, things = false): Selection | null {
    const best: { sel: Selection; depth: number } | null = null as { sel: Selection; depth: number } | null;
    const consider = (sel: Selection, x: number, y: number, rx: number, top: number, bottom: number) => {
      const s = toScreen(cam, size, x, y);
      const dx = Math.abs(px - s.x);
      const dy = py - s.y;
      if (dx <= rx * cam.zoom && dy >= -top * cam.zoom && dy <= bottom * cam.zoom) {
        const depth = depthOf(x, y);
        if (!best || depth > best.depth) (pickBest = { sel, depth });
      }
    };
    let pickBest: { sel: Selection; depth: number } | null = null;
    void best;
    const wrap = (sel: Selection, x: number, y: number, rx: number, top: number, bottom: number, inView = false) => {
      const s = inView ? toScreenView(cam, size, x, y) : toScreen(cam, size, x, y);
      const dx = Math.abs(px - s.x);
      const dy = py - s.y;
      if (dx <= rx * cam.zoom && dy >= -top * cam.zoom && dy <= bottom * cam.zoom) {
        const depth = inView ? x + y : depthOf(x, y);
        if (!pickBest || depth > pickBest.depth) pickBest = { sel, depth };
      }
    };
    void consider;
    for (const a of zoo.animals) {
      const sp = speciesOf(a.sp);
      const spot = tankSpot(a); // an animal swimming in a tank is above the floor and not where its tile is
      if (spot) wrap({ type: 'animal', id: a.id }, spot.x, spot.y, 20 + (sp?.size ?? 1) * 6, spot.z + spot.up + 6, 12 - spot.z, true);
      else wrap({ type: 'animal', id: a.id }, a.x, a.y, 16 + (sp?.size ?? 1) * 5, 20 + (sp?.size ?? 1) * 12, 10);
    }
    if (!things) {
      for (const s of zoo.staff) wrap({ type: 'staff', id: s.id }, s.x, s.y, 14, 38, 8);
      for (const v of zoo.visitors) wrap({ type: 'visitor', id: v.id }, v.x, v.y, 12, v.look.kid ? 28 : 36, 8);
    }
    if (pickBest) return (pickBest as { sel: Selection }).sel;
    const tl = tileAt(cam, size, px, py);
    // things: the tile may be any tile of the footprint, or a little above it (tall things)
    for (const dy of [0, 1, 2]) {
      const q = tileAt(cam, size, px, py - dy * 18 * cam.zoom);
      const l = L();
      if (!inside(l, q.x, q.y)) continue;
      const i = l.cover[idx(l, q.x, q.y)];
      if (i >= 0) return { type: 'item', id: zoo.items[i].id };
    }
    const l = L();
    if (inside(l, tl.x, tl.y)) {
      const e = l.ex[idx(l, tl.x, tl.y)];
      if (e >= 0) return { type: 'exhibit', id: e };
    }
    // a piece of a pen's fence (the fence is drawn tall, so a touch a little above its tile counts too): the fence card of that pen
    for (const dy of [0, 1]) {
      const q = tileAt(cam, size, px, py - dy * 14 * cam.zoom);
      const fk = `${q.x},${q.y}`;
      if (!zoo.fences[fk]) continue;
      const ex = l.exhibits.find((e) => wallTiles(zoo, l, e).includes(fk));
      if (ex) return { type: 'exhibit', id: ex.id, wall: true };
    }
    return null;
  }

  /** when the picture was last tapped (a card that opens from it ignores the click that follows the tap) */
  let lastCanvasTap = -1e9;
  let lastTapPt = { x: -1e9, y: -1e9 };
  function tap(px: number, py: number): void {
    lastCanvasTap = performance.now();
    const cr = canvas.getBoundingClientRect();
    lastTapPt = { x: cr.left + px, y: cr.top + py };
    const tl = tileAt(cam, size, px, py);
    if (mode.type === 'place') {
      const fp = sizeOf(ITEM.get(mode.kind)!, { f: mode.f });
      mode = { ...mode, x: tl.x - Math.floor((fp.w - 1) / 2), y: tl.y - Math.floor((fp.h - 1) / 2) };
      updateGhost();
      bars();
      return;
    }
    if (mode.type === 'penfit') {
      const ex = L().exhibits[mode.id];
      const box = ex ? penBox(zoo, ex) : null;
      if (box) { mode = { ...mode, side: sideAtScreen(box, cam, size, px, py) }; sfx('tap'); bars(); }
      return;
    }
    if (mode.type === 'movepen') {
      mv.centreOn(tl.x, tl.y);
      sfx('tap');
      bars();
      return;
    }
    if (mode.type === 'moveitem') {
      // (needs batch) nothing held: the tap picks a thing, an animal or a path piece up (a pen's floor lifts the whole pen); held: the tap says where it goes
      const m = movableAt(px, py);
      if (!mode.sel) {
        if (m) { pickUp(m); sfx('tap'); bars(); return; }
        const sel = pick(px, py, true);
        if (sel?.type === 'exhibit') { startMove(sel.id); return; }
        sfx('tap');
        toast('zoo-no', pic('information', 'toast-pic'), ui('mvNothingHere'));
        return;
      }
      // (while something is held, only a tap right on another thing's tiles picks that one up instead; an animal's picture is big and a tap on it is a target)
      const on = movableAt(px, py, true);
      // (a tap on the held thing itself takes the ghost back home: "never mind")
      if (on && sameSel(on, mode.sel)) { mode = { ...mode, at: null }; mvGhost(); bars(); return; }
      if (on && on.type === 'item' && mode.at === null) { pickUp(on); sfx('tap'); bars(); return; }
      const fp = footOf(zoo, mode.sel, mode.f);
      mode = { ...mode, at: cornerFor(fp, tl) };
      sfx('tap');
      mvGhost();
      bars();
      return;
    }
    if (mode.type === 'animal') {
      const spId = mode.sp;
      const r = buyAnimal(zoo, spId, tl.x, tl.y);
      const sp = speciesOf(spId)!;
      if (done(r, spName(sp), { x: tl.x + 0.5, y: tl.y + 0.5 }, () => buyAnimal(zoo, spId, tl.x, tl.y)) && r.ok) {
        void say(spName(sp));
        if (r.warn === 'mixed') toast('zoo-warn', pic('warning', 'toast-pic'), t('zooWarnMixed'));
        else if (r.warn === 'lonely') toast('zoo-warn', pic('people-holding-hands', 'toast-pic'), t('zooWarnLonely'));
      }
      return;
    }
    if (mode.type === 'land') {
      const bx = Math.floor(tl.x / BLOCK);
      const by = Math.floor(tl.y / BLOCK);
      if (zoo.land.includes(`${bx},${by}`)) {
        toast('zoo-no', pic('zoo-land', 'toast-pic'), t('zooAlreadyYours'));
        return;
      }
      const r = buyLand(zoo, bx, by);
      if (done(r, 'land', { x: bx * BLOCK + 6, y: by * BLOCK + 6 }, () => buyLand(zoo, bx, by))) {
        sfx('win');
        toast('zoo-yes', pic('zoo-land', 'toast-pic'), t('zooLandBought'));
      }
      return;
    }
    if (mode.type === 'brush') return;
    // play: an egg of the egg hunt, the entrance, then things
    const wp = fromScreen(cam, size, px, py);
    const egg = findEgg(zoo, wp.x, wp.y, () => rand(zoo));
    if (egg) {
      touched();
      sfx('coin');
      floatAt(egg.x, egg.y, `+${money(egg.n + egg.bonus)}`, '#fff59d');
      fb.burst(egg.x, egg.y, egg.last ? 20 : 6);
      if (egg.last) toast('zoo-yes level-up', pic('egg', 'toast-pic'), t('fbEggsAll'));
      bars();
      return;
    }
    if (tl.x === ENTRANCE.x && tl.y === ENTRANCE.y) {
      pricePanel();
      return;
    }
    const sel = pick(px, py);
    // a piece of litter under the finger (and no guest, animal or helper in the way): pick it up
    if (!sel || sel.type === 'item' || sel.type === 'exhibit') {
      const lk = litterAt(zoo, wp.x, wp.y);
      // (litter under a thing that has a card is not picked up by a tap on the thing: the card is what the child wanted)
      const underItem = (k: string): boolean => { const [kx, ky] = unkey(k); return zoo.items.some((i) => { const d = ITEM.get(i.kind); const fp = d && sizeOf(d, { f: i.f }); return Boolean(fp) && kx >= i.x && kx < i.x + fp!.w && ky >= i.y && ky < i.y + fp!.h; }); };
      if (lk && !(sel && underItem(lk))) {
        const [lx, ly] = unkey(lk);
        const pay = pickLitter(zoo, lk, dayNumber(new Date()));
        touched();
        sfx('coin');
        floatAt(lx + 0.5, ly + 0.5, pay > 0 ? `+${money(pay)}` : '✓', '#c5e1a5');
        fb.burst(lx + 0.5, ly + 0.5, 4);
        if (zoo.extra.b4.litterTapped % 4 === 0) void earnPoints(panelCtx);
        bars();
        return;
      }
    }
    selected = sel;
    if (!sel) {
      close();
      return;
    }
    sfx('tap');
    if (sel.type === 'visitor') {
      const gv = zoo.visitors.find((x) => x.id === sel.id);
      if (gv) answerTap(panelCtx, b4Hooks, gv);
    }
    card(sel);
  }

  // ----- cards -----

  const HABITAT_KEY: Record<string, SayKey> = {
    savanna: 'zooHaSavanna', forest: 'zooHaForest', jungle: 'zooHaJungle', desert: 'zooHaDesert', arctic: 'zooHaArctic', ocean: 'zooHaOcean', wetland: 'zooHaWetland', grass: 'zooHaGrass', rock: 'zooHaRock', aviary: 'zooHaAviary', reptile: 'zooHaReptile', farm: 'zooHaFarm',
  };
  const habitatName = (sp: Species) => t(HABITAT_KEY[sp.habitat] ?? 'zooHaGrass');

  function card(sel: Selection): void {
    if (sel.type === 'animal') { factNow = null; return animalCard(sel.id); }
    if (sel.type === 'visitor') return visitorCard(sel.id);
    if (sel.type === 'staff') return staffCard(sel.id);
    if (sel.type === 'item') return itemCard(sel.id);
    if (sel.wall) return zux.fenceCard(sel.id);
    return exhibitCard(sel.id);
  }

  /** The fact an animal card tells now (kept while the card is open; a tap on an animal picks a new one). */
  let factNow: { id: number; idx: number; said: boolean } | null = null;
  /** the animal whose send-away button was tapped once (the second tap within a few seconds sends it) */
  let sellArm: { id: number; at: number } | null = null;
  /** the pen card's "Change the pen…" part is unfolded (kept while the card is drawn again after a change) */
  let penEditOpen = false;
  /** the animal card's More… part is unfolded (the same) */
  let moreOpen = false;
  function animalCard(id: number): void {
    const a = zoo.animals.find((x) => x.id === id);
    const sp = a && speciesOf(a.sp);
    if (!a || !sp) return;
    const an = analyse(zoo);
    const n = an.needs.get(a.id);
    animalCall(sp);
    // (zoo ux) five facts for every animal: the card tells one (not the one told last), the fact button tells it again and then goes on to the next one
    const facts = factsOf(sp);
    const fresh = !factNow || factNow.id !== id;
    if (fresh) factNow = { id, idx: firstFact(sp.id, facts.length), said: false };
    const fnow = factNow!;
    const factStr = factText(facts[fnow.idx], lang());
    const clips = [spName(sp), factStr];
    const factP = h('p', { class: 'zoo-fact', 'data-fact': fnow.idx }, factStr);
    const factCount = h('small', { class: 'zux-fact-n' }, `${fnow.idx + 1}/${facts.length}`);
    const factBtn = button('pill act zux-fact-btn', () => {
      if (fnow.said) fnow.idx = nextFact(sp.id, fnow.idx, facts.length);
      fnow.said = true;
      const txt = factText(facts[fnow.idx], lang());
      factP.textContent = txt;
      factP.dataset.fact = String(fnow.idx);
      factCount.textContent = `${fnow.idx + 1}/${facts.length}`;
      clips[1] = txt;
      void say(txt);
    }, pic('light-bulb'), h('span', {}, ui('zuxFact')), factCount);
    factBtn.dataset.action = 'fact';
    factBtn.setAttribute('aria-label', `${ui('zuxFact')}: ${ui('zuxFactAgain')}`);
    const face = b7b.faceOf(a, 96, speciesThumb(sp, 96));
    const actions = h('div', { class: 'dialog-actions zoo-actions' });
    const ex = an.exOf.get(a.id);
    // a treat for this animal: a happiness bonus, with a short wait and a small limit for each day (the keepers feed by themselves)
    const ts = treatState(zoo, a.id);
    const treat = button(`pill act ${ts.left <= 0 || ts.wait > 0 ? 'dim' : ''}`.trim(), () => {
      const r = treatAnimal(zoo, a.id);
      if (r.ok) {
        touched();
        sfx('star');
        floatAt(a.x, a.y, `+${r.happy} ♥`, '#f48fb1');
        toast('zoo-yes', pic('zoo-feed', 'toast-pic'), t('zooTreatDone'));
        void say(t('zooTreatDone'));
      } else if (r.why !== 'nothing') {
        sfx('tap');
        toast('zoo-no', pic('hourglass-not-done', 'toast-pic'), t(r.why === 'wait' ? 'zooTreatWait' : 'zooTreatEnough'));
        void say(t(r.why === 'wait' ? 'zooTreatWait' : 'zooTreatEnough'));
      }
      bars();
      animalCard(id);
    }, pic('zoo-feed'), h('span', {}, t('zooTreat')), h('small', { class: 'treat-left', 'data-left': ts.left }, `${ts.left}/${TREATS_PER_DAY}`));
    treat.dataset.action = 'treat';
    treat.dataset.left = String(ts.left);
    actions.append(treat, ...b7.animalActions(a, () => animalCard(id)), ...b7b.animalButtons(a));
    // (zoo ux) the feed button opens the food card: what this animal eats (said and shown), the foods to put in its trough
    const feed = button('pill act', () => zux.feedCard(id), pic('zoo-feed'), h('span', {}, t('zooFeed')));
    feed.dataset.action = 'feed';
    actions.append(feed);
    if (ex !== undefined) {
      const heal = button(`pill act ${zoo.dollars < HEAL_COST ? 'dim' : ''}`.trim(), () => {
        const r = healEnclosure(zoo, ex);
        if (r.healed) { touched(); sfx('win'); toast('zoo-yes', pic('stethoscope', 'toast-pic'), t('zooHealed')); bars(); }
        animalCard(id);
      }, pic('stethoscope'), h('span', {}, `${t('zooVet')} ${money(HEAL_COST)}`));
      heal.dataset.action = 'heal';
      actions.append(heal);
    }
    const pickFood = button('pill act', () => feedPicker(panelCtx, a, (food) => {
      const r = treatAnimal(zoo, a.id);
      if (!r.ok) return r.why === 'enough' ? t('zooTreatEnough') : r.why === 'wait' ? t('zooTreatWait') : null;
      touched();
      floatAt(a.x, a.y, `+${r.happy} ♥`, '#f48fb1');
      void food;
      return null;
    }, () => { bars(); animalCard(id); }), pic('leafy-green'), h('span', {}, ui('b3FoodPick')));
    pickFood.dataset.action = 'food-pick';
    const moveB = button('pill act', () => movePanel(panelCtx, a.id, () => { afterAction(); }, () => startMoveMode({ type: 'animal', id: a.id })), pic('zoo-pen'), h('span', {}, ui('b3Move')));
    moveB.dataset.action = 'move-animal';
    const rename = button('pill act', () => namePanel(a.id), pic('pencil'), h('span', {}, t('zooRename')));
    rename.dataset.action = 'name-animal';
    actions.append(pickFood, moveB, rename);
    // (needs batch) sending an animal away takes two taps (the second within a few seconds), and the toast afterwards is the undo
    const sellText = `${t(a.baby ? 'zooSendBaby' : 'zooSend')} +${money(sellValue(a))}`;
    const sell = button('pill act danger', () => {
      if (!sellArm || sellArm.id !== a.id || Date.now() - sellArm.at > 4000) {
        const mine = { id: a.id, at: Date.now() };
        sellArm = mine;
        sell.classList.add('armed');
        sell.dataset.confirm = '1';
        sell.replaceChildren(pic('warning'), h('span', {}, ui('ndSellSure', { name: a.name ?? spName(sp) })));
        // (only this arming's own timer puts the button back: a late one must not undo a newer tap)
        setTimeout(() => { if (sell.isConnected && sellArm === mine) { sellArm = null; sell.classList.remove('armed'); delete sell.dataset.confirm; sell.replaceChildren(pic('zoo-sell'), h('span', {}, sellText)); } }, 4000);
        return;
      }
      sellArm = null;
      const r = sellAnimal(zoo, a.id);
      if (done(r, 'sell', undefined, () => sellAnimal(zoo, a.id))) {
        close();
        selected = null;
        actionToast('zoo-warn', pic('zoo-sell', 'toast-pic'), ui('ndSold', { name: a.name ?? spName(sp) }), ui('ndUndo'), () => undoLast());
      }
    }, pic('zoo-sell'), h('span', {}, sellText));
    sell.dataset.action = 'sell';
    // the first four buttons are the ones a child uses all the time; the rest fold behind "More…", so that the checklist is not pushed away
    // (the fold stays open while the card is drawn again after a treat or a vet visit)
    const more = h('div', { class: 'zoo-more-actions', hidden: !moreOpen });
    const moreBtn = button('pill act zoo-more-btn', () => {
      moreOpen = more.hidden;
      more.hidden = !moreOpen;
      moreBtn.replaceChildren(h('span', {}, moreOpen ? ui('ndLess') : ui('ndMore')));
      moreBtn.setAttribute('aria-expanded', String(moreOpen));
    }, h('span', {}, moreOpen ? ui('ndLess') : ui('ndMore')));
    moreBtn.dataset.action = 'more-actions';
    moreBtn.setAttribute('aria-expanded', String(moreOpen));
    const keep = new Set(['feed', 'pet', 'play']);
    for (const b of [...actions.children]) if (!keep.has((b as HTMLElement).dataset.action ?? '')) more.append(b);
    more.append(sell);
    actions.append(moreBtn, more);
    // (needs batch) "What I need" sits right under the name: every need a tick or a cross with a Fix-it button
    const needsBlock = needsUi.animalBlock(id, () => animalCard(id));
    panel('zoo-animal', a.name ? `${a.name} · ${spName(sp)}` : spName(sp), a.name ? [a.name, ...clips] : clips,
      h('div', { class: 'zoo-scroll' },
        h('div', { class: 'zoo-card-head' }, face, h('div', {},
          h('div', { class: 'zux-fact-row' }, factP, factBtn),
          b7b.rareLine(a),
          h('p', { class: 'zoo-sub b3-age', 'data-stage': stageOf(a) }, [ageText(a), a.ill ? t('zooSickAnimal') : null, habitatName(sp), `★${sp.appeal}`].filter(Boolean).join(' · ')))),
        needsBlock ?? h('p', { class: 'panel-note' }, t('zooLoose')),
        h('div', { class: 'zoo-meters' },
          meter(t('zooHealth'), a.health, 'm-health'), meter(t('zooHappy'), a.happy, 'm-happy'), meter(ui('b3Fed'), a.food, 'm-food')),
        b7.animalBlock(a, () => animalCard(id)),
        h('div', { class: 'b3-sec', 'data-sec': 'growth' }, stageStrip(sp, a), h('p', { class: 'zoo-sub b3-grows' }, growthLine(a)), babyWatch(zoo, an, a)),
        h('div', { class: 'b3-sec', 'data-sec': 'care' }, eatsLine(sp), dietBonus(zoo, a.id) > 0 ? h('p', { class: 'b3-tasty' }, `😋 ${ui('b3Tasty')}`) : null,
          likesLine(sp, ex !== undefined ? L().exhibits[ex]?.items ?? [] : []),
          ex !== undefined && toyJoy(sp, L().exhibits[ex]) > 0 ? h('p', { class: 'b3-joy' }, `♥ ${ui('b3ToyJoy', { n: toyJoy(sp, L().exhibits[ex]) })}`) : null)),
      actions);
    void n;
    open!.el.dataset.animal = String(a.id);
    open!.el.dataset.ill = a.ill ? '1' : '0';
    if (fresh) void say(clips);
  }

  const EX_KEY: Record<string, SayKey> = { open: 'zooExOpen', aquarium: 'zooExAquarium', aviary: 'zooExAviary', reptile: 'zooExReptile' };
  /** the wall level of a pen (batch 6a) */
  const penLevel = (id: number): number => L().exhibits[id]?.wallLevel ?? 1;
  const WALL_NAME = (n: number): string => wallLevelName(n, lang());

  // ----- (batch 6a) moving a whole pen: lift it, drag it, turn it, put it down (green) or let it go back (red) -----

  function startMove(id: number): void {
    const why = mv.start(id);
    if (why) {
      sfx('tap');
      toast('zoo-no', pic('prohibited', 'toast-pic'), ui(MOVE_WHY[why === 'same' ? 'nothing' : why]));
      return;
    }
    close();
    mode = { type: 'movepen' };
    selected = null;
    ghost = null;
    preview = null;
    sfx('tap');
    // (the view moves to the pen, so that the child sees it lift)
    const p = mv.plan();
    if (p) { const c = isoOf(p.x0 + p.w / 2, p.y0 + p.h / 2); cam = { ...cam, x: cam.x + (c.x - cam.x) * 0.6, y: cam.y + (c.y - cam.y) * 0.6 }; }
    bars();
  }
  // ----- (zoo ux) making a pen bigger or smaller on the map: pick a side, see the green ghost and the price, tap OK -----

  /** The first side (in screen order) where the pen can grow or shrink now; the side that is already picked is kept when it works. */
  function firstOpenSide(id: number, kind: FitKind, keep: Side | null = null): Side | null {
    const l = L();
    const ok = (s: Side): boolean => !fitOf(zoo, l, id, s, kind).why;
    if (keep && ok(keep)) return keep;
    return sidesOnScreen().find(ok) ?? keep ?? sidesOnScreen()[0];
  }
  function startFit(id: number, kind: FitKind): void {
    const ex = L().exhibits[id];
    const box = ex ? penBox(zoo, ex) : null;
    if (!ex || !box) {
      sfx('tap');
      toast('zoo-no', pic('prohibited', 'toast-pic'), ui('b7bWhyShape'));
      return;
    }
    close();
    mode = { type: 'penfit', id, side: firstOpenSide(id, kind), kind };
    selected = { type: 'exhibit', id };
    ghost = null;
    preview = null;
    sfx('tap');
    // (the view moves to the pen, so that the child sees the whole pen and its new row)
    const c = isoOf(box.x0 + box.w / 2, box.y0 + box.h / 2);
    cam = { ...cam, x: cam.x + (c.x - cam.x) * 0.7, y: cam.y + (c.y - cam.y) * 0.7 };
    bars();
  }
  const asDone = (r: PenDone): Done => (r.ok ? r : { ok: false, why: r.why === 'money' ? 'money' : 'blocked' });
  function commitFit(): void {
    if (mode.type !== 'penfit') return;
    const { id, side, kind } = mode;
    if (!side) return;
    const fit = fitOf(zoo, L(), id, side, kind);
    if (fit.why) {
      sfx('tap');
      toast('zoo-no', pic('prohibited', 'toast-pic'), whyOf(fit.why));
      return;
    }
    const run = (): Done => asDone(kind === 'grow' ? growPen(zoo, id, side) : shrinkPen(zoo, id, side));
    const at = fit.box ? { x: fit.box.x0 + fit.box.w / 2, y: fit.box.y0 + fit.box.h / 2 } : undefined;
    if (done(run(), 'pen-size', at, run)) {
      sfx(kind === 'grow' ? 'win' : 'coin');
      toast('zoo-yes', pic('zoo-pen', 'toast-pic'), kind === 'grow' ? ui('b7bGrown') : ui('b7bShrunk', { money: money(fit.price) }), kind === 'grow' ? `-${money(fit.price)}` : null);
      if (mode.type === 'penfit') mode = { ...mode, side: firstOpenSide(id, kind, side) };
      bars();
    }
  }
  /** The Done button of the bigger / smaller mode: back to the fence card. */
  function fitDone(id: number): HTMLButtonElement {
    const b = button('round mode-cancel', () => { leaveMode(); zux.fenceCard(id); }, icon('close'));
    b.dataset.action = 'mode-cancel';
    b.setAttribute('aria-label', lang() === 'af' ? 'Klaar' : 'Done');
    return b;
  }

  function commitMove(): void {
    if (mode.type !== 'movepen') return;
    const id = mv.exId();
    const spot = mv.spot();
    const why = mv.why();
    if (why === 'same') {
      toast('zoo-warn', pic('information', 'toast-pic'), ui('b6aMoveSame'));
      return;
    }
    if (why) {
      sfx('tap');
      toast('zoo-no', pic('prohibited', 'toast-pic'), ui(MOVE_WHY[why]));
      return;
    }
    const r = moveEnclosure(zoo, id, spot);
    // (a move is free, and one undo lifts the pen back)
    if (done(r, 'move', { x: spot.ox + 1, y: spot.oy + 1 }, () => moveEnclosure(zoo, id, spot))) {
      sfx('win');
      toast('zoo-yes', pic('zoo-pen', 'toast-pic'), ui('b6aMoveDone'));
      leaveMode();
    }
  }

  // ----- (needs batch) Move mode: tap a thing, an animal or a path piece, then tap where it goes (or hold it and drag); a pen's floor lifts the whole pen -----

  const sameSel = (a: MoveSel, b: MoveSel): boolean => a.type === b.type && (a.type === 'path' ? b.type === 'path' && a.x === b.x && a.y === b.y : 'id' in b && a.id === b.id);
  /**
   * What a finger on the picture could pick up: a thing or an animal under it, else a piece of path on its tile. With `exact` a thing counts only when
   * the tile under the finger is one of its own tiles (the tolerant pick that lets a tall thing be tapped by its top would otherwise swallow a tap on
   * the tile in front of it, the most natural place to put something down).
   */
  function movableAt(px: number, py: number, exact = false): MoveSel | null {
    const sel = pick(px, py, true);
    const tl = tileAt(cam, size, px, py);
    if (sel?.type === 'item') {
      const it = zoo.items.find((o) => o.id === sel.id);
      const def = it && ITEM.get(it.kind);
      const fp = it && def ? sizeOf(def, it) : { w: 1, h: 1 };
      const on = Boolean(it) && tl.x >= it!.x && tl.x < it!.x + fp.w && tl.y >= it!.y && tl.y < it!.y + fp.h;
      if (!exact || on) return { type: 'item', id: sel.id };
    } else if (sel?.type === 'animal') return { type: 'animal', id: sel.id };
    else if (sel && sel.type !== 'exhibit') return null;
    const kind = zoo.paths[tileKey(tl.x, tl.y)];
    return kind && !(tl.x === ENTRANCE.x && tl.y === ENTRANCE.y) ? { type: 'path', x: tl.x, y: tl.y, kind } : null;
  }
  function startMoveMode(sel: MoveSel | null = null, drag = false): void {
    close();
    mv.cancel();
    mode = { type: 'moveitem', sel: null, at: null, f: false, r: 0, drag };
    selected = null;
    ghost = null;
    preview = null;
    if (sel) pickUp(sel);
    if (!drag) sfx('tap');
    bars();
  }
  /** Picks something up: it is outlined, and its ghost starts where it stands. */
  function pickUp(sel: MoveSel): void {
    if (mode.type !== 'moveitem') return;
    const it = sel.type === 'item' ? zoo.items.find((o) => o.id === sel.id) : undefined;
    mode = { ...mode, sel, at: null, f: Boolean(it?.f), r: it ? facingOf(it) : 0 };
    selected = sel.type === 'path' ? null : sel;
    mvGhost();
  }
  function heldName(sel: MoveSel): { name: string; pic: Node } | null {
    if (sel.type === 'item') { const it = zoo.items.find((o) => o.id === sel.id); const def = it && ITEM.get(it.kind); return def ? { name: name(def), pic: itemThumb(def, 36) } : null; }
    if (sel.type === 'animal') { const a = zoo.animals.find((o) => o.id === sel.id); const sp = a && speciesOf(a.sp); return sp ? { name: a.name ?? spName(sp), pic: speciesThumb(sp, 36) } : null; }
    const p = PATHS.find((x) => x.id === sel.kind);
    return p ? { name: name(p), pic: groundThumb({ path: sel.kind }, 36) } : null;
  }
  /** Why the held thing cannot go where it hangs (null: it can; `same`: it still hangs at home). */
  function mvWhy(): string | null {
    if (mode.type !== 'moveitem' || !mode.sel) return 'same';
    const sel = mode.sel;
    const home = homeOf(zoo, sel);
    const at = mode.at ?? home;
    if (!at || !home) return 'nothing';
    if (sel.type === 'item') {
      const it = zoo.items.find((o) => o.id === sel.id);
      if (!it) return 'nothing';
      if (at.x === home.x && at.y === home.y && mode.f === Boolean(it.f) && mode.r === facingOf(it)) return 'same';
      return moveWhy(zoo, sel.id, at.x, at.y, mode.f);
    }
    if (sel.type === 'animal') return animalWhy(zoo, sel.id, at.x, at.y);
    return pathWhy(zoo, { x: sel.x, y: sel.y }, at);
  }
  function mvWhyText(why: string): string {
    if (why === 'noenclosure') return ui('mvAnimalPen');
    if (why === 'mixed') return t('zooWarnMixed');
    if (why === 'ground') return ui('b3MoveGround');
    if (why === 'same') return ui('mvSame');
    return whyText(why as Why);
  }
  /** The ghost of the held thing where it hangs now (green when it can stand there). */
  function mvGhost(): void {
    if (mode.type !== 'moveitem' || !mode.sel) { ghost = null; return; }
    const sel = mode.sel;
    const at = mode.at ?? homeOf(zoo, sel);
    if (!at) { ghost = null; return; }
    const fp = footOf(zoo, sel, mode.f);
    const why = mvWhy();
    const it = sel.type === 'item' ? zoo.items.find((o) => o.id === sel.id) : undefined;
    const a = sel.type === 'animal' ? zoo.animals.find((o) => o.id === sel.id) : undefined;
    ghost = { x: at.x, y: at.y, w: fp.w, h: fp.h, ok: why === null, kind: it?.kind, turned: mode.f, r: mode.r, sp: a?.sp, path: sel.type === 'path' ? sel.kind : undefined };
  }
  function commitMoveItem(): void {
    if (mode.type !== 'moveitem' || !mode.sel) return;
    const sel = mode.sel;
    const at = mode.at ?? homeOf(zoo, sel);
    const why = mvWhy();
    if (why || !at) { sfx('tap'); toast(why === 'same' ? 'zoo-warn' : 'zoo-no', pic(why === 'same' ? 'information' : 'prohibited', 'toast-pic'), why ? mvWhyText(why) : ui('mvHintDrop')); return; }
    const f = mode.f;
    const r = mode.r;
    const run = (): Done => (sel.type === 'item' ? moveItem(zoo, sel.id, at.x, at.y, f, r) : sel.type === 'animal' ? moveAnimalTo(zoo, sel.id, at.x, at.y) : movePath(zoo, { x: sel.x, y: sel.y }, at));
    const fp = footOf(zoo, sel, f);
    if (done(run(), 'move-item', { x: at.x + fp.w / 2, y: at.y + fp.h / 2 }, run)) {
      sfx('win');
      toast('zoo-yes', pic('zoo-move', 'toast-pic'), ui('mvMoved'));
      mode = { type: 'moveitem', sel: null, at: null, f: false, r: 0, drag: false };
      selected = null;
      ghost = null;
      bars();
    }
  }

  function exhibitCard(id: number): void {
    const l = L();
    const ex = l.exhibits[id];
    if (!ex) return;
    const an = analyse(zoo);
    const all = animalsIn(zoo, l, ex);
    // (needs batch) every kind inside with its checklist, the kind with the worst need first
    const needsBlock = needsUi.penBlock(id, () => exhibitCard(id));
    void an;
    const feed = button('pill act', () => {
      feedEnclosure(zoo, id);
      touched();
      sfx('star');
      toast('zoo-yes', pic('zoo-feed', 'toast-pic'), t('zooFed'));
    }, pic('zoo-feed'), h('span', {}, t('zooFeedAll')));
    feed.dataset.action = 'feed-all';
    const moveBtn = button('pill act b6a-move', () => startMove(id), icon('hand'), h('span', {}, ui('b6aMove')));
    moveBtn.dataset.action = 'move-pen';
    const wall = wallBlock(zoo, l, id, {
      upgrade: () => {
        const r = upgradeWalls(zoo, L(), id);
        if (done(r, 'wall', undefined, () => upgradeWalls(zoo, L(), id))) {
          sfx('win');
          toast('zoo-yes', pic('zoo-pen', 'toast-pic'), ui('b6aWallDone', { name: WALL_NAME(penLevel(id)) }));
        }
        exhibitCard(id);
      },
      paint: (c) => {
        const r = colourWalls(zoo, L(), id, c);
        if (done(r, 'wall-colour', undefined, () => colourWalls(zoo, L(), id, c))) toast('zoo-yes', pic('artist-palette', 'toast-pic'), ui('b6aColourSet', { name: WALL_PALETTE[c][lang()] }));
        exhibitCard(id);
      },
    });
    // (areas) what is wrong comes first; everything that changes the pen (size, fence, colours, moving it) folds behind "Change the pen…"
    const edit = h('div', { class: 'zoo-pen-edit', hidden: !penEditOpen }, zux.fenceTools(id, true, false), b7b.penBlock(id, () => exhibitCard(id)), wall, h('div', { class: 'dialog-actions zoo-actions' }, moveBtn));
    const editBtn = button('pill act zoo-pen-edit-btn', () => { penEditOpen = edit.hidden; edit.hidden = !penEditOpen; editBtn.replaceChildren(pic('hammer-and-wrench'), h('span', {}, penEditOpen ? ui('arPenEditLess') : ui('arPenEdit'))); editBtn.setAttribute('aria-expanded', String(penEditOpen)); }, pic('hammer-and-wrench'), h('span', {}, penEditOpen ? ui('arPenEditLess') : ui('arPenEdit')));
    editBtn.dataset.action = 'pen-edit';
    editBtn.setAttribute('aria-expanded', String(penEditOpen));
    panel('zoo-exhibit', t('zooEnclosure'), t('zooEnclosure'),
      h('div', { class: 'zoo-scroll' },
        h('p', { class: 'zoo-sub zoo-ex-kind', 'data-kind': ex.kind }, t(EX_KEY[ex.kind])),
        h('p', { class: 'zoo-sub' }, `${ex.tiles.length} ${t('zooTiles')} · ${ex.open.length ? t('zooHasGate') : t('zooNoGate')} · ${ex.shelters ? t('zooHasShelter') : t('zooNoShelter')} · ${ex.water ? t('zooHasWater') : t('zooNoWater')}`),
        all.length && !(l.views.get(id)?.length) ? h('p', { class: 'panel-note zoo-no-path' }, t('zooNoPathHere')) : null,
        all.length ? needsBlock : h('p', { class: 'panel-note' }, t('zooEmptyEnclosure')),
        ex.items.length === 0 ? h('p', { class: 'panel-note zoo-bare' }, ui('zooBarePen')) : null,
        needsUi.whoFits(id),
        petBlock(zoo, l, id),
        editBtn, edit),
      h('div', { class: 'dialog-actions zoo-actions' }, ...(all.length ? [feed] : []), ...(all.length ? b7.penActions(id, () => exhibitCard(id)) : [])));
    open!.el.dataset.exhibit = String(id);
  }

  // ----- guests' moods -----

  const FACE_KEY: Record<Face, SayKey> = { happy: 'zooFaceHappy', neutral: 'zooFaceNeutral', sad: 'zooFaceSad', angry: 'zooFaceAngry', tired: 'zooFaceTired', excited: 'zooFaceExcited', scared: 'zooFaceScared', love: 'zooFaceLove', cry: 'zooFaceCry' };
  const ACT_KEY: Record<Act, SayKey> = {
    walk: 'zooActWalk', run: 'zooActRun', stand: 'zooActStand', look: 'zooActLook', photo: 'zooActPhoto', pose: 'zooActPose', eat: 'zooActEat', drink: 'zooActDrink', sit: 'zooActSit', queue: 'zooActQueue',
    cheer: 'zooActCheer', cry: 'zooActCry', wave: 'zooActWave', throw: 'zooActThrow', toilet: 'zooActToilet', leave: 'zooActLeave', search: 'zooActSearch',
  };
  const KIND_KEY: Record<GuestKind, SayKey> = { solo: 'zooKindSolo', family: 'zooKindFamily', couple: 'zooKindCouple', school: 'zooKindSchool', tourist: 'zooKindTourist', elder: 'zooKindElder', pram: 'zooKindPram' };
  const NEED_KEYS: Record<Need, { n: SayKey; one: SayKey; tip: SayKey }> = {
    toilet: { n: 'zooCmToiletN', one: 'zooCmToilet1', tip: 'zooTipToilet' }, thirst: { n: 'zooCmThirstN', one: 'zooCmThirst1', tip: 'zooTipThirst' },
    hunger: { n: 'zooCmHungerN', one: 'zooCmHunger1', tip: 'zooTipHunger' }, tired: { n: 'zooCmTiredN', one: 'zooCmTired1', tip: 'zooTipTired' },
    queue: { n: 'zooCmQueueN', one: 'zooCmQueue1', tip: 'zooTipQueue' }, lost: { n: 'zooCmLostN', one: 'zooCmLost1', tip: 'zooTipLost' },
    crowded: { n: 'zooCmCrowdedN', one: 'zooCmCrowded1', tip: 'zooTipCrowded' }, litter: { n: 'zooCmLitterN', one: 'zooCmLitter1', tip: 'zooTipLitter' },
    pricey: { n: 'zooCmPriceyN', one: 'zooCmPricey1', tip: 'zooTipPricey' }, sadanimals: { n: 'zooCmSadAnimalsN', one: 'zooCmSadAnimals1', tip: 'zooTipSadAnimals' },
    bored: { n: 'zooCmBoredN', one: 'zooCmBored1', tip: 'zooTipBored' },
  };
  const faceCanvas = (face: Face, size = 40): HTMLCanvasElement => thumb((g) => drawEmoji(g, face, size / 2, size / 2, size / 2 - 1.5, t0), size);
  const needCanvas = (need: Need, size = 40): HTMLCanvasElement => thumb((g) => drawBubble(g, THOUGHT_ICON[thoughtOf(need)], size / 2, size - 4, size / 24, 0), size);
  const cmText = (need: Need, n: number): string => (n === 1 ? t(NEED_KEYS[need].one) : `${n} ${t(NEED_KEYS[need].n)}`);

  /** the build menu category (or the price) that fixes a complaint */
  function goFix(fix: Fix): void {
    close();
    if ('price' in fix) pricePanel();
    else buildMenu(fix.cat);
  }

  const b4Hooks: B4Hooks = {
    floatAt: (x, y, text, colour) => floatAt(x, y, text, colour),
    burst: (x, y, n) => fb.burst(x, y, n),
    goFix: (fix) => goFix(fix),
    redraw: () => { if (selected) card(selected); },
    speciesThumb: (sp, size) => speciesThumb(sp, size),
  };
  const b4Budget = { n: 0 };

  function moodPanel(): void {
    const ms = summarise(zoo, 3);
    const head = h('div', { class: 'zoo-mood-head' },
      h('span', { class: 'mood-face', 'data-face': ms.face }, faceCanvas(ms.face, 64)),
      h('div', {}, h('strong', { class: 'mood-avg' }, `${ms.avg}%`), h('div', { class: 'zoo-sub' }, ms.guests ? `${ms.guests} ${t('zooMoodGuests')} · ${ms.happy} ${t('zooMoodHappyCount')} · ${ms.unhappy} ${t('zooMoodUnhappyCount')}` : t('zooMoodNone'))));
    const rows = ms.complaints.map((c) => {
      const b = button('pill act primary mood-fix', () => goFix(c.fix), h('span', {}, 'price' in c.fix ? t('zooFixPrice') : t('zooFixIt')));
      b.dataset.fix = 'price' in c.fix ? 'price' : c.fix.cat;
      const row = h('li', { class: 'mood-row', 'data-need': c.need, 'data-count': c.count }, needCanvas(c.need, 40), h('div', { class: 'mood-what' }, h('strong', {}, cmText(c.need, c.count)), h('small', {}, t(NEED_KEYS[c.need].tip))), b);
      return row;
    });
    const list = rows.length ? h('ul', { class: 'mood-list' }, ...rows) : h('p', { class: 'zoo-fact' }, ms.guests ? t('zooMoodAllGood') : t('zooMoodNone'));
    panel('zoo-mood', t('zooMoodTitle'), [t('zooMoodTitle'), ...ms.complaints.map((c) => t(NEED_KEYS[c.need].n))], h('div', { class: 'zoo-scroll' }, head, rows.length ? h('h3', { class: 'zoo-sub' }, t('zooMoodTopComplaints')) : null, list, crowdSection(zoo, analyse(zoo).facts.capacity, () => { close(); staffPanel(); }), happinessSection(zoo, b4Hooks)));
  }

  let cardUpdate: (() => void) | null = null;
  function updateCard(): void {
    cardUpdate?.();
  }
  function tipOf(v: ZooVisitor): SayKey {
    const need = topNeed(v);
    if (need) return NEED_KEYS[need].tip;
    if (v.plan.type === 'leave') return 'zooTipLeaving';
    if (v.money < 3) return 'zooTipBroke';
    return v.mood >= 66 ? 'zooTipHappy' : 'zooTipOk';
  }

  function visitorCard(id: number): void {
    const first = zoo.visitors.find((x) => x.id === id);
    if (!first) return;
    const body = h('div', { class: 'zoo-guest-body zoo-scroll' });
    setNeedNames(Object.fromEntries((Object.keys(NEED_KEYS) as Need[]).map((n) => [n, t(NEED_KEYS[n].n)])));
    const said = guestSentence(first, talkCtx(zoo, analyse(zoo)));
    panel('zoo-visitor', first.name, [`${first.name}`, t(tipOf(first))], body);
    void say(said.clips);
    const el = open!.el;
    el.dataset.visitor = String(id);
    const build = (): void => {
      const v = zoo.visitors.find((x) => x.id === id);
      if (!v) {
        cardUpdate = null;
        close();
        selected = null;
        return;
      }
      const group = t(GROUP_KEY[v.fav] ?? 'zooAll');
      const who = v.role === 'teacher' ? t('zooKindTeacher') : t(KIND_KEY[v.kind]);
      const need = topNeed(v);
      el.dataset.face = v.face;
      el.dataset.need = need ?? '';
      el.dataset.act = actOf(zoo, v);
      body.replaceChildren(
        h('div', { class: 'zoo-guest-head' }, h('span', { class: 'guest-face', 'data-face': v.face }, faceCanvas(v.face, 56)),
          h('div', {}, h('div', { class: 'guest-feel' }, `${t('zooFeeling')}: ${t(FACE_KEY[v.face])}`), h('div', { class: 'zoo-sub guest-age' }, `${t('zooAge')}: ${t(v.look.kid ? 'zooChild' : 'zooAdult')} · ${who}`))),
        h('div', { class: 'zoo-meters' }, meter(t('zooHappy'), v.mood, 'm-mood'), meter(t('zooHungry'), 100 - v.hunger, 'm-hunger'), meter(t('zooThirsty'), 100 - v.thirst, 'm-thirst'), meter(t('zooBladder'), 100 - v.bladder, 'm-toilet'), meter(t('zooEnergy'), v.energy, 'm-energy'), meter(t('zooFun'), v.fun, 'm-fun')),
        h('p', { class: 'zoo-sub guest-line' }, `${t('zooMoney')}: ${money(v.money)} · ${t('zooLikes')}: ${group}`),
        h('p', { class: 'zoo-sub guest-doing' }, `${t('zooDoing')}: ${t(ACT_KEY[actOf(zoo, v)])}`, v.thought && v.thoughtLeft > 0 ? ` · ${words()[v.thought]}` : ''),
        ...(requestBlock(zoo, v) ? [requestBlock(zoo, v)!] : []),
        likesBlock(zoo, v, group),
        h('div', { class: 'zoo-says', 'data-says': said.text },
          h('span', { class: 'says-who' }, `${t('fbSays')}:`), h('q', { class: 'says-text' }, said.text),
          (() => { const b = button('pill act', () => void say(said.clips), pic('speaker-high-volume'), h('span', {}, t('fbHearAgain'))); b.dataset.action = 'hear-again'; return b; })()),
        h('p', { class: 'zoo-fact zoo-tip' }, t(tipOf(v))),
      );
    };
    cardUpdate = build;
    build();
  }

  function staffCard(id: number): void {
    const s = zoo.staff.find((x) => x.id === id);
    if (!s) return;
    const def = STAFF.get(s.kind)!;
    const DID: Record<string, [number, SayKey]> = {
      keeper: [zoo.stats.animalsFed, 'zooStaffDidKeeper'], cleaner: [zoo.stats.litterPicked, 'zooStaffDidCleaner'], vet: [zoo.stats.healed, 'zooStaffDidVet'],
      guide: [zoo.stats.guided, 'zooStaffDidGuide'], entertainer: [zoo.stats.cheered, 'zooStaffDidEntertainer'], attendant: [zoo.stats.served, 'zooStaffDidAttendant'],
      security: [zoo.extra.stats.calmed, 'fbStaffDidSecurity'], photographer: [zoo.extra.stats.photographed, 'fbStaffDidPhotographer'], mascot: [zoo.extra.stats.mascot, 'fbStaffDidMascot'],
    };
    const did = DID[s.kind];
    const sack = button('pill act danger', () => {
      const r = fire(zoo, s.id);
      if (done(r, 'fire', undefined, () => fire(zoo, s.id))) { close(); selected = null; }
    }, pic('waving-hand'), h('span', {}, t('zooFire')));
    sack.dataset.action = 'fire';
    panel('zoo-staff-card', s.name ? `${s.name} · ${name(def)}` : name(def), [name(def), def.about[lang()]], h('div', { class: 'zoo-scroll' },
      h('p', { class: 'zoo-fact' }, def.about[lang()]),
      h('p', { class: 'zoo-sub' }, `${t('zooWage')}: ${money(s.wage)}/${t('zooDayShort')}`, zoo.strike ? ` · ${t('zooOnStrike')}` : ''),
      did ? h('p', { class: 'zoo-sub staff-did', 'data-n': did[0] }, `${t('zooStaffInAll')}: ${did[0]} ${t(did[1])}`) : null,
      s.kind === 'ranger' ? h('p', { class: 'zoo-sub staff-did', 'data-n': zoo.extra.b4.patrols }, ui('b4DidRanger', { n: zoo.extra.b4.patrols })) : null,
      traitBlock(s, () => { touched(); staffCard(s.id); }),
      levelBlock(panelCtx, s, b4Hooks),
      h('div', { class: 'dialog-actions zoo-actions' }, sack)));
  }

  const TAG_ABOUT: Partial<Record<string, SayKey>> = {
    food: 'zooAboutFood', drink: 'zooAboutDrink', snack: 'zooAboutSnack', restaurant: 'zooAboutRestaurant', souvenir: 'zooAboutShop', toilet: 'zooAboutToilet', bench: 'zooAboutBench', bin: 'zooAboutBin',
    fountain: 'zooAboutFountain', firstaid: 'zooAboutFirstAid', info: 'zooAboutInfo', lamp: 'zooAboutLamp', atm: 'zooAboutAtm', parking: 'zooAboutParking', sign: 'zooAboutSign', ride: 'zooAboutRide',
    playground: 'zooAboutPlay', show: 'zooAboutArena', hall: 'zooAboutHall', shelter: 'zooAboutShelter', water: 'zooAboutWater', toy: 'zooAboutToy', perch: 'zooAboutToy', feeder: 'zooAboutToy', tree: 'zooAboutTree', rock: 'zooAboutScenery', scenery: 'zooAboutScenery', night: 'fbAboutNight',
  };

  const clock = (m: number) => `${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  /** the show times, the performers and the next show, for the card of the arena */
  function showInfo(): HTMLElement {
    const cast = zoo.animals.filter((a) => canPerform(a.sp));
    const next = nextShow(zoo);
    const on = showOn(zoo);
    return h('div', { class: 'zoo-show-info', 'data-cast': cast.length },
      h('p', { class: 'zoo-sub' }, `${t('zooShowTimes')} ${SHOW_TIMES.map(clock).join(' · ')} (${SHOW_LENGTH} min)`),
      h('p', { class: 'zoo-sub' }, on ? t('zooShowNow') : next !== null ? `${t('zooShowNext')}: ${clock(next)}` : ''),
      h('p', { class: cast.length ? 'zoo-sub' : 'panel-note' }, cast.length ? `${t('zooShowCast')}: ${[...new Set(cast.map((a) => (speciesOf(a.sp) ? spName(speciesOf(a.sp)!) : a.sp)))].join(', ')}` : t('zooShowNoCast')));
  }
  function itemCard(id: number): void {
    const it = zoo.items.find((x) => x.id === id);
    const def = it && ITEM.get(it.kind);
    if (!it || !def) return;
    const sellB = button('pill act danger', () => {
      const r = removeItem(zoo, it.id);
      if (done(r, 'remove', { x: it.x + 0.5, y: it.y + 0.5 }, () => removeItem(zoo, it.id))) { close(); selected = null; }
    }, pic('wastebasket'), h('span', {}, `${t('zooRemove')} +${money(Math.floor(def.price * SELL_BACK))}`));
    sellB.dataset.action = 'remove-item';
    const turnB = button('pill act', () => { selected = { type: 'item', id: it.id }; rotateNow(); itemCard(id); }, icon('rotate'), h('span', {}, t('zooToolRotate')));
    turnB.dataset.action = 'rotate-item';
    // (needs batch) "Move it": the Move mode with this thing already held
    const moveB = button('pill act primary', () => startMoveMode({ type: 'item', id: it.id }), icon('hand'), h('span', {}, ui('mvItem')));
    moveB.dataset.action = 'move-item';
    const about = it.kind === 'conservation-centre' ? 'fbAboutCentre' : TAG_ABOUT[def.tag];
    const b4about = itemAbout(it.kind) ?? itemAboutB5(it.kind);
    const b5open = itemExtraButton(it.kind, panelCtx, b5Hooks);
    const arena = it.kind === 'show-arena' ? showInfo() : null;
    const rescueHost = h('div', { class: 'zoo-rescue-host' });
    const drawRescue = () => rescueHost.replaceChildren(rescueSection(fb, () => { drawRescue(); bars(); }));
    panel('zoo-item-card', name(def), [name(def), about ? t(about) : b4about ?? name(def)],
      h('div', { class: 'zoo-card-head' }, itemThumb(def, 96), h('div', {}, about ? h('p', { class: 'zoo-fact' }, t(about)) : b4about ? h('p', { class: 'zoo-fact' }, b4about) : null,
        h('p', { class: 'zoo-sub' }, [def.fee ? `${t('zooFee')} ${money(def.fee)}` : null, def.upkeep ? `${money(def.upkeep)}/${t('zooDayShort')}` : null].filter(Boolean).join(' · ')))),
      arena,
      unreachable(zoo, L()).items.some((u) => u.id === it.id) ? h('p', { class: 'panel-note zoo-no-path' }, t('zooNoPathThing')) : null,
      it.kind === 'conservation-centre' ? rescueHost : null,
      it.kind === TROUGH ? troughSection(panelCtx, it.id, () => itemCard(id)) : null,
      toyHint(zoo, it.kind),
      ...b7.itemBlocks(it, () => itemCard(id)),
      ...b7b.itemBlocks(it, () => itemCard(id)),
      levelSection(panelCtx, id, () => itemCard(id)),
      h('div', { class: 'dialog-actions zoo-actions' }, ...(b5open ? [b5open] : []), moveB, turnB, sellB));
    if (it.kind === 'conservation-centre') drawRescue();
    open!.el.dataset.item = it.kind;
  }

  // ----- the entrance price -----

  function pricePanel(): void {
    const an = analyse(zoo);
    const slider = h('input', { class: 'zoo-price', type: 'range', min: '0', max: '100', step: '1', value: String(zoo.price), 'aria-label': t('zooGateTitle') }) as HTMLInputElement;
    const big = h('div', { class: 'zoo-price-big' });
    const hint = h('p', { class: 'zoo-value' });
    const info = h('p', { class: 'zoo-sub' });
    const draw = () => {
      const a = analyse(zoo);
      const v = valueHint(zoo.price, a.worth);
      big.replaceChildren(pic('admission-tickets'), h('strong', { 'data-price': zoo.price }, money(zoo.price)));
      hint.className = `zoo-value ${v}`;
      hint.dataset.value = v;
      hint.textContent = t(VALUE_KEY[v]);
      info.textContent = `${t('zooWorth')}: ~${money(a.worth)} · ${t('zooGuestsDay')}: ~${a.perDay}`;
      slider.value = String(zoo.price);
      bars();
    };
    const set = (n: number) => {
      setPrice(zoo, n);
      if (!zoo.hints.includes('priceset')) zoo.hints.push('priceset');
      touched();
      draw();
      afterAction();
    };
    slider.addEventListener('input', () => set(Number(slider.value)));
    const steps = h('div', { class: 'zoo-steps' }, ...[0, 1, 2, 3, 5, 8, 12, 20, 50, 100].map((n) => {
      const b = button('pill act step', () => set(n), money(n));
      b.dataset.step = String(n);
      return b;
    }));
    const hoursHost = h('div', { class: 'zoo-hours-host' });
    const drawHours = () => hoursHost.replaceChildren(hoursSection(fb, drawHours));
    const minus = button('round', () => set(zoo.price - 1), '−');
    const plus = button('round', () => set(zoo.price + 1), '+');
    minus.dataset.action = 'price-minus';
    plus.dataset.action = 'price-plus';
    const guideRow = h('div', { class: 'zoo-guide-row' }, h('p', { class: 'panel-note' }, t('mkGuideHelp')));
    const guideSwitch = button('pill act zoo-guide-switch', () => { setGuide(!zoo.extra.guide); drawGuideSwitch(); }, '');
    guideSwitch.dataset.action = 'guide-toggle';
    const drawGuideSwitch = () => {
      guideSwitch.textContent = t(zoo.extra.guide ? 'mkGuideOn' : 'mkGuideOff');
      guideSwitch.setAttribute('aria-pressed', String(zoo.extra.guide));
      guideSwitch.classList.toggle('on', zoo.extra.guide);
    };
    drawGuideSwitch();
    const dressBtn = button('pill act zoo-wardrobe-row', () => openWardrobe(), pic('top-hat'), ui('wrWardrobe'));
    dressBtn.dataset.action = 'wardrobe-row';
    guideRow.prepend(meerkatPicture(zoo.extra.dress, 0.55));
    guideRow.append(guideSwitch, dressBtn);
    panel('zoo-price-panel', t('zooGateTitle'), [t('zooGateTitle'), t('zooGateHelp'), t('mkGuideHelp')],
      h('p', { class: 'panel-note' }, t('zooGateHelp')),
      h('div', { class: 'zoo-price-row' }, minus, big, plus, gateSection(panelCtx, () => { close(); brandPanel(panelCtx, ZOO_IDEAS[lang()], () => afterAction()); }, () => pricePanel())), slider, steps, hint, info, b7.gateBlock(() => pricePanel()), guideRow, hoursHost);
    drawHours();
    draw();
    if (!zoo.hints.includes('price')) { zoo.hints.push('price'); touched(); }
    void an;
  }
  const VALUE_KEY: Record<string, SayKey> = { free: 'zooValFree', cheap: 'zooValCheap', fair: 'zooValFair', pricey: 'zooValPricey', toomuch: 'zooValToomuch' };

  // ----- staff -----

  /** the three people who offer themselves for a job */
  function pickPanel(kind: StaffKind): void {
    const def = STAFF.get(kind)!;
    panel('zoo-pick', name(def), [name(def)], h('div', { class: 'zoo-scroll' }, pickList(zoo, kind, PIC_FOR_STAFF[kind], (who) => {
      const r = hire(zoo, kind, who);
      if (done(r, 'hire', undefined, () => hire(zoo, kind, who))) { toast('zoo-yes', pic(PIC_FOR_STAFF[kind], 'toast-pic'), `${who.name} · ${name(def)} ✓`); staffPanel(); }
    })));
  }

  function staffPanel(): void {
    const draw = () => {
      const c = costsPerDay(zoo);
      const hired = h('div', { class: 'zoo-staff-list' }, ...(zoo.staff.length ? zoo.staff.map((s) => {
        const def = STAFF.get(s.kind)!;
        const row = button('zoo-staff-row', () => { close(); selected = { type: 'staff', id: s.id }; staffCard(s.id); },
          pic(PIC_FOR_STAFF[s.kind] ?? 'bust-in-silhouette'), h('span', { class: 'crew-who' }, h('strong', {}, s.name ? `${s.name} · ${name(def)}` : name(def)), specLine(s)), canImprove(s) ? h('span', { class: 'crew-new' }, '+') : null, levelChip(s), h('span', { class: 'price' }, `${money(s.wage)}/${t('zooDayShort')}`));
        row.dataset.staff = s.kind;
        return row;
      }) : [h('p', { class: 'panel-note' }, t('zooNoStaff'))]));
      const cards = h('div', { class: 'card-grid zoo-grid' }, ...STAFF_TYPES.map((def) => {
        if (!isOpen(zoo, `staff-${def.id}`, def.stars)) {
          const c = button('shop-card zoo-card level', () => { void say([name(def), t('zooNeedsStars')]); askResearch(`staff-${def.id}`, name(def), def.stars, def.hire * 4); },
            pic(PIC_FOR_STAFF[def.id]), h('span', { class: 'shop-name' }, name(def)), h('span', { class: 'price locked' }, pic('locked'), `★${def.stars}`));
          c.dataset.staff = def.id;
          c.dataset.locked = '1';
          return c;
        }
        const c = button(`shop-card zoo-card ${zoo.dollars < def.hire ? 'short' : 'ok'}`, () => {
          void say(name(def));
          pickPanel(def.id);
        }, pic(PIC_FOR_STAFF[def.id]), h('span', { class: 'shop-name' }, name(def)),
          h('small', { class: 'about' }, def.about[lang()]),
          h('span', { class: `price ${zoo.dollars < def.hire ? 'short' : ''}`.trim() }, money(def.hire)), h('small', { class: 'upkeep' }, `${money(def.wage)}/${t('zooDayShort')}`));
        c.dataset.staff = def.id;
        c.dataset.action = 'hire';
        return c;
      }));
      const strike = zoo.strike ? h('p', { class: 'panel-note strike' }, pic('zzz', 'note-pic'), t('zooStrike')) : null;
      panel('zoo-staff', t('zooToolStaff'), [t('zooToolStaff')],
        h('p', { class: 'zoo-sub' }, `${t('zooDailyBill')}: ${money(c.total)} (${t('zooWages')} ${money(c.wages)})`), strike, cleanerNote(zoo), hired, h('h3', {}, t('zooHire')), cards);
    };
    draw();
  }


  // ----- names -----

  const ZOO_IDEAS = { af: ['Wildepark', 'Sonskyn-Dieretuin', 'Dierebos', 'Klein Safari', 'Vriende-Dieretuin', 'Bontland'], en: ['Wild Park', 'Sunshine Zoo', 'Animal Woods', 'Little Safari', 'Friends Zoo', 'Colour Land'] };
  /** asks for a name: for the zoo, or (with an animal's id) for an animal */
  function namePanel(animalId?: number): void {
    const a = animalId !== undefined ? zoo.animals.find((x) => x.id === animalId) : undefined;
    if (animalId !== undefined && !a) return;
    if (!a) return brandPanel(panelCtx, ZOO_IDEAS[lang()], () => afterAction());
    namePicker(panelCtx, a.id, { done: () => afterAction() });
  }

  // ----- what do I need for the next star -----

  function starPanel(): void {
    const an = analyse(zoo, true);
    const sp = starPlan(zoo, an);
    const go = (fix: StarPart['fix']) => {
      close();
      if (fix === 'price') pricePanel();
      else if (fix === 'staff') staffPanel();
      else buildMenu(fix);
    };
    const head = sp.next
      ? h('p', { class: 'zoo-fact star-missing', 'data-missing': sp.missing }, `${t('zooStNow')} ${Math.round(sp.score)}/${sp.target}: ${sp.missing} ${t('zooStMore')} (★${sp.next})`)
      : h('p', { class: 'zoo-fact' }, t('zooStMax'));
    const parts = h('div', { class: 'star-parts' }, ...sp.parts.map((x, i) => {
      const row = h('div', { class: 'star-part', 'data-part': x.key },
        meter(`${t(PART_KEY[x.key])} ${x.have}/${x.max}`, (100 * x.have) / x.max),
        i < 3 && x.max - x.have >= 1 ? h('small', { class: 'star-tip' }, t(x.tip)) : null,
        i < 3 && x.max - x.have >= 1 ? (() => { const b = button('pill act', () => go(x.fix), h('span', {}, t('zooStGo'))); b.dataset.fix = String(x.fix); return b; })() : null);
      return row;
    }));
    const opens: Node[] = [];
    if (sp.next) {
      const u = sp.unlocks;
      const faces: Node[] = [
        ...u.species.slice(0, 6).map((id) => speciesOf(id)).filter((x): x is Species => Boolean(x)).map((x) => speciesThumb(x, 44)),
        ...u.things.slice(0, 6).map((id) => ITEM.get(id)).filter((x): x is Item => Boolean(x)).map((x) => itemThumb(x, 44)),
      ];
      opens.push(h('h3', { class: 'zoo-sub' }, `${t('zooStOpens')}: ${u.species.length} ${t('zooStSpecies')}, ${u.things.length} ${t('zooStThings')}, ${u.other.length} ${t('zooStOther')}`), h('div', { class: 'star-faces' }, ...faces));
    }
    panel('zoo-starpanel', t('zooStTitle'), [t('zooStTitle'), sp.next ? t('zooStMore') : t('zooStMax')], head, parts, ...opens, h('p', { class: 'panel-note' }, t('zooStHow')));
    open!.el.dataset.next = String(sp.next ?? 0);
  }

  // ----- the animal of the day -----

  function aotdToast(force = false): void {
    if (!force && (zoo.aotdDay === zoo.day || !zoo.welcomed || zoo.animals.length === 0)) return;
    const pick = animalOfDay(zoo);
    if (!pick) return;
    zoo.aotdDay = zoo.day;
    touched();
    const sp = pick.sp;
    const who = pick.animal?.name ? `${pick.animal.name} (${spName(sp)})` : spName(sp);
    const box = h('div', { class: 'aotd-body' }, h('strong', {}, `${t('zooAotd')}: ${who}`), h('small', {}, spFact(sp)), h('small', {}, t(pick.animal ? 'zooAotdHave' : 'zooAotdGet')));
    toast('zoo-yes zoo-aotd', speciesThumb(sp, 56), box);
    void say([t('zooAotd'), spName(sp), spFact(sp)]);
  }

  // ----- goals and numbers -----

  function stats(tab: 'goals' | 'today' | 'trophies' | 'numbers' | 'records' = 'goals'): void {
    const an = analyse(zoo, true);
    const body = h('div', { class: 'zoo-stats-body' });
    const tabs = h('div', { class: 'tabs zoo-tabs' });
    const draw = () => {
      tabs.replaceChildren(...(['goals', 'today', 'trophies', 'numbers', 'records'] as const).map((k) => {
        const b = button(`tab ${k === tab ? 'on' : ''}`.trim(), () => { tab = k; draw(); }, pic(k === 'goals' ? 'bullseye' : k === 'today' ? 'calendar' : k === 'trophies' ? 'trophy' : k === 'numbers' ? 'bar-chart' : 'paw-prints'), h('span', { class: 'tab-name' }, k === 'trophies' ? t('tpPage') : k === 'today' ? ui('dzShort') : t(k === 'goals' ? 'zooToolGoals' : k === 'numbers' ? 'zooToolStats' : 'zooRecords')));
        b.dataset.tab = k;
        return b;
      }));
      body.replaceChildren(...content().filter((x): x is Node => Boolean(x)));
    };
    const content = (): Array<Node | null> => {
      if (tab === 'goals') {
        const mineGoals = gradeGoals(panelCtx, an);
        const soon = nextGoals(zoo, an, 3);
        // (a goal that stands under "next" is not said a second time in the list)
        const list = goalStates(zoo, an).filter((x) => !x.goal.bands && !soon.some((s) => s.goal.id === x.goal.id)).sort((a, b) => Number(a.paid) - Number(b.paid) || b.have / b.need - a.have / a.need);
        const [mn, mall] = missionCount(zoo);
        const miss = h('div', { class: 'zoo-missions', 'data-done': mn }, h('h3', { class: 'zoo-sub' }, `${t('zooMissions')} ${mn}/${mall}`),
          ...MISSIONS.map((m) => h('div', { class: `zoo-mission ${zoo.missions.includes(m.id) ? 'paid' : ''}`.trim(), 'data-mission': m.id }, h('span', { class: 'goal-mark' }, zoo.missions.includes(m.id) ? '✓' : ''), h('span', { class: 'goal-name' }, t(m.say)), h('span', { class: 'price' }, `+${money(m.dollars)}`))));
        const nextBox = soon.length ? h('div', { class: 'zoo-next-goals' }, h('h3', { class: 'zoo-sub' }, t('zooGoalsNext')), ...soon.map((s) => h('div', { class: 'zoo-goal', 'data-goal': s.goal.id }, h('span', { class: 'goal-mark' }, ''), h('span', { class: 'goal-name' }, s.goal.name[lang()]), h('span', { class: 'meter-bar goal-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, (100 * s.have) / s.need)}%` })), h('span', { class: 'price' }, `+${money(s.goal.dollars)}`)))) : null;
        return [mineGoals, zoo.firstPen === 'on' ? null : mn < mall && !zoo.noMissions ? miss : null, nextBox, h('div', { class: 'zoo-goals' }, ...list.map((s) => {
          const row = h('div', { class: `zoo-goal ${s.paid ? 'paid' : s.done ? 'ready' : ''}`.trim(), 'data-goal': s.goal.id, 'data-paid': s.paid ? 1 : 0 },
            h('span', { class: 'goal-mark' }, s.paid ? '✓' : s.done ? '★' : ''),
            h('span', { class: 'goal-name' }, s.goal.name[lang()]),
            h('span', { class: 'meter-bar goal-bar' }, h('span', { class: 'meter-fill good', style: `width:${Math.min(100, (100 * s.have) / s.need)}%` })),
            h('span', { class: 'price' }, `+${money(s.goal.dollars)}`));
          return row;
        }))];
      }
      if (tab === 'today') return [dailyBody(panelCtx, { leave: (path) => void save().then(() => go(path)) })];
      if (tab === 'trophies') return [trophyBody(panelCtx)];
      if (tab === 'numbers') {
        const r = ratingOf(zoo, an.facts);
        const c = costsPerDay(zoo);
        const parts = (Object.keys(r.parts) as Array<keyof typeof r.parts>).map((k) => {
          const max = { animals: 30, happy: 20, guests: 15, clean: 10, facilities: 15, scenery: 10 }[k];
          return meter(t(PART_KEY[k]), (100 * r.parts[k]) / max);
        });
        const nextAt = STAR_AT.find((x) => x > zoo.score);
        const hist = h('div', { class: 'zoo-hist' }, ...zoo.history.slice(-7).map((d) => h('span', { class: 'hist-bar', title: `${d.guests}` },
          h('span', { class: 'hist-fill', style: `height:${Math.min(100, d.guests / 2)}%` }), h('small', {}, String(d.guests)))));
        return [
          h('p', { class: 'zoo-sub' }, `${t('zooRating')}: ${'★'.repeat(zoo.stars)}${'☆'.repeat(5 - zoo.stars)} (${Math.round(zoo.score)}/100)${nextAt ? ` · ${t('zooNextStar')} ${nextAt}` : ''}`),
          h('div', { class: 'zoo-meters' }, ...parts),
          h('div', { class: 'zoo-facts' },
            fact(t('zooSpecies'), an.facts.species), fact(t('zooAnimals'), an.facts.animals), fact(t('zooGuestsToday'), zoo.stats.guestsToday), fact(t('zooGuestsTotal'), zoo.stats.guestsTotal),
            fact(t('zooIncomeToday'), money(zoo.stats.incomeToday)), fact(t('zooCostsDay'), money(c.total)), fact(t('zooLearned'), money(zoo.stats.learned)), fact(t('zooBabies'), zoo.stats.babies)),
          h('h3', {}, t('zooLastDays')), hist,
        ];
      }
      if (tab === 'records') {
        const st = zoo.stats;
        const rows: Array<[string, number | string]> = [
          [t('zooRecBestDay'), st.bestDay], [t('zooRecPeak'), st.peakGuests], [t('zooRecBestIncome'), money(st.bestIncome)], [t('zooRecDays'), zoo.day], [t('zooRecBought'), st.animalsBought], [t('zooRecSent'), st.animalsSent],
          [t('zooRecFed'), st.animalsFed], [t('zooRecHealed'), st.healed], [t('zooRecLitter'), st.litterPicked], [t('zooRecShows'), st.shows], [t('zooRecShowGuests'), st.showGuests],
          [t('zooRecGoals'), zoo.goals.length], [t('zooRecKinds'), new Set(zoo.everKept).size], [t('zooRecGuided'), st.guided],
        ];
        const aotd = button('pill act', () => aotdToast(true), pic('sparkles'), h('span', {}, t('zooAotd')));
        aotd.dataset.action = 'aotd';
        return [h('div', { class: 'zoo-facts zoo-records' }, ...rows.map(([l, v]) => fact(l, v))), aotd];
      }
      return [];
    };
    const fact = (label: string, v: string | number) => h('div', { class: 'zoo-fact-row' }, h('span', {}, label), h('strong', {}, String(v)));
    panel('zoo-stats', t('zooToolGoals'), t('zooToolGoals'), tabs, body);
    draw();
  }
  const PART_KEY: Record<string, SayKey> = { animals: 'zooPartAnimals', happy: 'zooPartHappy', guests: 'zooPartGuests', clean: 'zooPartClean', facilities: 'zooPartFacilities', scenery: 'zooPartScenery' };

  // ----- life -----

  function react(events: Ev[]): void {
    let stagesShown = 0;
    b4Budget.n = 0;
    b5Budget.n = 0;
    for (const e of events) {
      if (e.type === 'money') {
        floatAt(e.x, e.y, `+${money(e.n)}`, '#fff59d');
        if (t0 - lastCoin > 0.6) { lastCoin = t0; sfx('coin'); }
      }
      else if (e.type === 'leave') {
        // a last word at the gate: the unhappy complain, the happy say thanks (not every one, so that the gate does not flood)
        if (floats.length < 10 && e.mood < 35) floatAt(e.x, e.y, e.need ? words()[thoughtOf(e.need)] : words().sad, '#ef9a9a');
        else if (floats.length < 6 && e.mood >= 78 && e.name.length % 3 === 0) floatAt(e.x, e.y, words().happy, '#c5e1a5');
      }
      else if (e.type === 'baby') {
        babyParty(e, fb);
        if (e.rare) {
          const rsp = speciesOf(e.sp);
          toast('zoo-yes level-up', pic('sparkles', 'toast-pic'), h('strong', { 'data-b7b': 'rare-born' }, ui('b7bRareBorn', { colour: (() => { const v = variantById(e.sp, e.rare!); return v ? (lang() === 'af' ? v.af : v.en) : ''; })() })), rsp ? spName(rsp) : null);
          fb.burst(e.x, e.y, 24);
        }
      } else if (e.type === 'stage') {
        const sp = speciesOf(e.sp);
        const a = zoo.animals.find((x) => x.id === e.id);
        if (sp && a && stagesShown++ < 2) toast('zoo-yes', pic(e.stage === 'elderly' ? 'older-person' : 'baby', 'toast-pic'), e.stage === 'elderly' ? ui('b3Retire', { name: a.name ?? spName(sp) }) : ui('b3Grew', { name: a.name ?? spName(sp), stage: stageName(a).toLowerCase() }));
      } else if (e.type === 'star') {
        toast('zoo-yes level-up', pic('glowing-star', 'toast-pic'), h('strong', { 'data-new-stars': e.stars }, `${e.stars} ★ ${t('zooNewStar')}`));
        sfx('win');
        void say(t('zooNewStar'));
      } else if (e.type === 'goal') {
        const gl = goalStates(zoo, analyse(zoo)).find((x) => x.goal.id === e.id);
        toast('zoo-yes medal-won', pic('trophy', 'toast-pic'), gl?.goal.name[lang()] ?? t('zooGoalDone'), `+${money(e.dollars)}`);
        sfx('win');
      } else if (e.type === 'mission') {
        const m = MISSIONS.find((x) => x.id === e.id);
        toast('zoo-yes medal-won', pic('trophy', 'toast-pic'), `${t('zooMiDone')} +${money(e.dollars)}`, m ? h('small', {}, t(m.say)) : null);
        sfx('fanfare');
        void say(t('zooMiDone'));
        hintShown = null;
        if (missionCount(zoo)[0] === MISSIONS.length) { toast('zoo-yes', pic('glowing-star', 'toast-pic'), t('zooMiAllDone')); void say(t('zooMiAllDone'), { after: true }); }
      } else if (e.type === 'sick') {
        const sp = speciesOf(e.sp);
        toast('zoo-warn', pic('thermometer', 'toast-pic'), `${sp ? spName(sp) : ''} ${t('zooIsSick')}`);
        void say(t('zooIsSick'));
      } else if (e.type === 'heal') {
        const sp = speciesOf(e.sp);
        toast('zoo-yes', pic('stethoscope', 'toast-pic'), `${sp ? spName(sp) : ''} ${t('zooIsWell')}`);
        sfx('star');
      } else if (e.type === 'show') {
        if (e.phase === 'start') {
          toast('zoo-yes', pic('circus-tent', 'toast-pic'), t('zooShowStart'));
          sfx('fanfare');
          void say(t('zooShowStart'));
          for (let i = 0; i < 14; i++) confetti.push({ x: e.x + (Math.random() - 0.5) * 3, y: e.y + (Math.random() - 0.5) * 3, born: t0 });
        } else {
          toast('zoo-yes', pic('circus-tent', 'toast-pic'), `${t('zooShowEnd')} ${e.guests} ${t('zooShowWatched')} +${money(e.dollars)}`);
          sfx('coin');
        }
      } else if (e.type === 'strike') {
        toast('zoo-no', pic('zzz', 'toast-pic'), t('zooStrike'));
        void say(t('zooStrike'));
      } else if (e.type === 'back') {
        toast('zoo-yes', pic('zoo-keeper', 'toast-pic'), t('zooBackToWork'));
      } else if (e.type === 'day') {
        toast('zoo-day', pic('bar-chart', 'toast-pic'), `${t('zooDay')} ${e.day}: ${e.guests} ${t('zooGuestsWord')} · +${money(e.income)} · −${money(e.costs)}`);
      } else if (e.type === 'b4') {
        reactB4(e, panelCtx, b4Hooks, b4Budget);
      } else if (e.type === 'b5') {
        reactB5(e, panelCtx, b5Hooks, b5Budget);
      } else {
        // (a rescue offered while the hospital has its helicopter: it flies in)
        if (e.type === 'offer' && hasHeli(zoo)) { b5Hooks.heli(); toast('zoo-yes', pic('helicopter', 'toast-pic'), ui('b5HeliToast')); zoo.extra.b5.hosp.helis++; }
        reactFb(e, fb);
      }
    }
    for (const e of events) {
      if (e.type !== 'star' && e.type !== 'goal' && e.type !== 'mission') continue;
      const won = giveSticker(p, zoo, e);
      if (won) {
        toast('zoo-yes sticker-won', stickerArt(won.sticker, 'toast-sticker'), h('strong', {}, t('zooStickerWon')));
        void saveProfile(p);
      }
      // a goal of the child's grade also wins a trophy
      const gl = e.type === 'goal' ? GOALS.find((x) => x.id === e.id) : undefined;
      if (gl?.trophy !== undefined) {
        const tw = giveTrophy(p, zoo, goalTrophyKey(gl.id), gl.trophy);
        if (tw) { toast('zoo-yes sticker-won', stickerArt(tw.sticker, 'toast-sticker'), h('strong', {}, ui('tpNew')), h('small', {}, gl.name[lang()])); void saveProfile(p); }
      }
    }
    if (events.length) {
      touched();
      if (pressing()) sinceBars = 1; // (as soon as the finger is up)
      else bars();
    }
  }
  let lastCoin = -9;
  // batch 5: the rescue helicopter (the time it appeared) and the hooks of the extras page
  let heliAt: number | null = null;
  const b5Budget = { n: 0 };
  const b5Hooks: B5Hooks = {
    openBuild: (cat) => buildMenu(cat as Cat),
    startLand: () => startLand(),
    floatAt: (x, y, text, colour) => floatAt(x, y, text, colour),
    burst: (x, y, n = 16) => { for (let i = 0; i < n; i++) confetti.push({ x: x + (Math.random() - 0.5) * 3, y: y + (Math.random() - 0.5) * 3, born: t0 }); },
    applyMusic: () => setAmbience(zoo.extra.b5.music),
    heli: () => { heliAt = t0; sfx('fanfare'); },
    paid: (n) => { sfx('coin'); toast('zoo-yes', pic('dollar-banknote', 'toast-pic'), `+${money(n)}`); },
  };
  /** what ui-fb.ts needs from this screen */
  const fb: FbCtx = {
    zoo, toast, panel, close, touched, bars, afterAction, floatAt, meter, nameAnimal: (id) => namePanel(id), speciesThumb,
    burst: (x, y, n = 16) => { for (let i = 0; i < n; i++) confetti.push({ x: x + (Math.random() - 0.5) * 3, y: y + (Math.random() - 0.5) * 3, born: t0 }); },
    onPhase: () => bars(),
    reward: (e) => {
      const won = giveSticker(p, zoo, e);
      if (won) { toast('zoo-yes sticker-won', stickerArt(won.sticker, 'toast-sticker'), h('strong', {}, t('zooStickerWon'))); void saveProfile(p); }
    },
  };
  const confetti: Array<{ x: number; y: number; born: number }> = [];

  let last = performance.now();
  let frame = 0;
  let sinceSave = 0;
  let sinceBars = 0;
  let sinceBest = 0;
  // A finger on a button must not find that button replaced under it (the tap would be lost): while one is down, and for a moment after,
  // the news of the zoo itself waits with building the bars and the dock again. What the child does still shows at once.
  let pressAt = -Infinity;
  el.addEventListener('pointerdown', (e) => { if ((e.target as Element | null)?.closest?.('button')) pressAt = performance.now(); }, true);
  const pressing = (): boolean => performance.now() - pressAt < 900;
  function loop(now: number): void {
    if (disposed) return;
    frame = requestAnimationFrame(loop);
    if (now - last < 30) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (document.hidden) return;
    advance(dt);
    sinceSave += dt;
    if (dirty && sinceSave > 8) {
      sinceSave = 0;
      void save();
    }
    paintFrame();
  }
  function advance(dt: number): void {
    t0 += dt;
    if (!still && speed > 0) {
      react(stepZoo(zoo, dt * speed));
    }
    for (let i = floats.length - 1; i >= 0; i--) if (t0 - floats[i].born > floats[i].life) floats.splice(i, 1);
    stepGuide(dt);
    sinceBest += dt;
    if (sinceBest > 3) {
      sinceBest = 0;
      if (trackBest(zoo)) touched();
    }
    sinceBars += dt;
    if (sinceBars > 0.8 && !pressing()) {
      sinceBars = 0;
      checks();
      bars();
    }
  }
  /** batch 5: what is painted over the picture (zones, skin, safari glow, the helicopter) */
  function b5Scene(): B5Scene {
    const b = zoo.extra.b5;
    const zones = Object.entries(b.zones).map(([k, th]) => { const [bx, by] = k.split(',').map(Number); return { bx, by, colour: ZONE_COLOUR[th] ?? '#888888', label: zoneLabel(th) }; });
    const heli = heliAt === null ? null : t0 - heliAt;
    if (heli !== null && heli > 6) heliAt = null;
    return { skin: b.skin, safari: b.safari, zones, heli };
  }
  /**
   * The scene as the picture shows it in a turned view (turn.ts): the zoo and its layout are the turned copy (turn-zoo.ts), and everything that is
   * given by tiles (the thing being placed, the brush, the land for sale, the pen that is lifted, floating money, the zones) is turned the same way.
   * With no turn the scene is returned as it is.
   */
  function turnScene(sc: Scene): Scene {
    const k = turnNow();
    if (k === 0) return sc;
    const tv = turnedView(sc.zoo, k, sc.L);
    const tile = (x: number, y: number): [number, number] => rotTile(k, x, y);
    const sel = sc.selected;
    const out: Scene = { ...sc, zoo: tv.zoo, L: tv.L, turn: k, real: sc.zoo, exOf: tv.exToReal };
    if (sel?.type === 'exhibit') out.selected = { type: 'exhibit', id: tv.exToView(sel.id) };
    if (sc.ghost) {
      const gh = sc.ghost;
      const r = rotRect(k, gh.x, gh.y, gh.w, gh.h);
      const def = gh.kind ? ITEM.get(gh.kind) : undefined;
      const nr = rotFacing(k, gh.r ?? (gh.turned ? 3 : 0));
      const turned = def ? (def.building ? nr % 2 === 1 : def.w === def.h ? Boolean(gh.turned) : nr % 2 === 1) : false;
      out.ghost = { ...gh, x: r.x, y: r.y, w: r.w, h: r.h, turned, r: nr };
    }
    if (sc.preview) out.preview = { ...sc.preview, tiles: sc.preview.tiles.map(([x, y]) => tile(x, y)) };
    if (sc.forSale) out.forSale = sc.forSale.map((b) => { const r = rotRect(k, b.bx * 12, b.by * 12, 12, 12); return { ...b, bx: Math.round(r.x / 12), by: Math.round(r.y / 12) }; });
    out.floats = sc.floats.map((f) => ({ ...f, ...rotPoint(k, f.x, f.y) }));
    if (sc.confetti) out.confetti = sc.confetti.map((c) => ({ ...c, ...rotPoint(k, c.x, c.y) }));
    if (sc.lift) out.lift = { ...sc.lift, tiles: sc.lift.tiles.map(([x, y]) => tile(x, y)), from: sc.lift.from.map(([x, y]) => tile(x, y)) };
    if (sc.b5) out.b5 = { ...sc.b5, zones: sc.b5.zones.map((z) => { const r = rotRect(k, z.bx * 12, z.by * 12, 12, 12); return { ...z, bx: Math.round(r.x / 12), by: Math.round(r.y / 12) }; }) };
    return out;
  }
  function paintFrame(): void {
    const lifted = mode.type === 'movepen' ? mv.scene() : null;
    for (let i = confetti.length - 1; i >= 0; i--) if (t0 - confetti[i].born > 4) confetti.splice(i, 1);
    const scene: Scene = {
      zoo: lifted ? lifted.zoo : zoo, L: lifted ? lifted.L : L(), cam, size, t: t0, selected, ghost, preview, floats, words: words(), lang: lang(), far: cam.zoom < 0.55,
      forSale: mode.type === 'land' ? landForSale(zoo) : null,
      weather: weatherOf(zoo, zoo.day), season: seasonOf(zoo.day), confetti, showing: Boolean(showOn(zoo)), holiday: currentHoliday(),
      b5: b5Scene(),
      ...(lifted ? { lift: lifted.lift } : {}),
    };
    renderZoo(g, turnScene(scene), dpr);
    placePins();
    b7.place();
  }

  const leaving = () => {
    if (dirty) void save();
  };
  window.addEventListener('pagehide', leaving);
  document.addEventListener('visibilitychange', leaving);

  // ----- the meerkat guide -----

  const gs = newGuide(zoo);
  let guideNow: HintId | null = null;
  let guideHideAt = 0;
  let guideTalkUntil = 0;
  let guideAcc = 0;
  let guideCheck = 0;
  const g2 = guideCanvas.getContext('2d');
  function sayHint(id: HintId, speak = true): void {
    guideNow = id;
    const text = t(HINT_TEXT[id]);
    guideText.textContent = text;
    guideBubble.hidden = false;
    guideHideAt = t0 + Math.max(8, 3 + text.length * 0.1);
    guideTalkUntil = t0 + 3.5;
    if (speak) void say(text);
  }
  /** Tapping the meerkat (or its bubble) says the hint again; with no hint yet, it gives one. */
  function guideTap(): void {
    if (!zoo.extra.guide) return;
    sfx('tap');
    const id = guideNow ?? nextHint(zoo, analyse(zoo), gs, true);
    if (id) sayHint(id);
  }
  function applyFlip(): void {
    setFlip(zoo.extra.flip);
    flipChip.setAttribute('aria-pressed', String(zoo.extra.flip));
    flipChip.classList.toggle('on', zoo.extra.flip);
    stage.dataset.flip = zoo.extra.flip ? '1' : '0';
  }
  function applyTurn(): void {
    setTurn(zoo.extra.turn);
    stage.dataset.turn = String(zoo.extra.turn);
  }
  /** Turns the picture to k quarter turns (0 front, 1 right, 2 back, 3 left); the camera keeps looking at the same ground. */
  function setTurnView(k: number, announce = true): void {
    const to = (((Math.round(k) % 4) + 4) % 4) as Quarter;
    if (to === turnNow() && to === zoo.extra.turn) return;
    const c = centreOf(cam);
    zoo.extra.turn = to;
    applyTurn();
    const m = isoOf(c.x, c.y);
    cam = { ...cam, x: m.x, y: m.y };
    touched();
    if (announce) quickToast('view', 'zoo-yes', pic('repeat-button', 'toast-pic'), ui(`zooTurnView${to}` as UiKey));
  }
  function turnBy(d: number): void {
    sfx('tap');
    setTurnView(turnNow() + d);
  }
  function setFlipView(on: boolean): void {
    zoo.extra.flip = on;
    applyFlip();
    touched();
    quickToast('view', 'zoo-yes', pic('left-right-arrow', 'toast-pic'), ui(on ? 'zooFlipOn' : 'zooFlipOff'));
  }
  function openSounds(): void {
    soundsPanel(panelCtx, { paid: (n) => { sfx('coin'); toast('zoo-yes', pic('dollar-banknote', 'toast-pic'), `+${money(n)}`); } });
  }
  function openCards(id?: string): void {
    cardsPanel(panelCtx, { sounds: () => openSounds() }, id);
  }
  function openWardrobe(): void {
    wardrobePanel(panelCtx, { changed: () => { guideAcc = 1; } });
  }
  function applyGuide(): void {
    guideBox.hidden = !zoo.extra.guide;
    if (!zoo.extra.guide) { guideBubble.hidden = true; guideNow = null; }
  }
  function setGuide(on: boolean): void {
    zoo.extra.guide = on;
    touched();
    applyGuide();
    if (on) guideTap();
  }
  function stepGuide(dt: number): void {
    if (!zoo.extra.guide) return;
    if (!guideBubble.hidden && t0 > guideHideAt) guideBubble.hidden = true;
    guideAcc += dt;
    if (guideAcc > 0.12) {
      const talking = t0 < guideTalkUntil;
      if (g2 && (talking || Math.floor(t0 * 8) !== Math.floor((t0 - guideAcc) * 8))) {
        g2.clearRect(0, 0, guideCanvas.width, guideCanvas.height);
        drawMeerkat(g2, guideCanvas.width / 2, (MEERKAT_H - 6) * GS, GS, { t: t0, talk: talking }, zoo.extra.dress);
      }
      guideAcc = 0;
    }
    // a hint when it is time (only while the zoo runs, with nothing open on top of it)
    guideCheck += dt;
    if (guideCheck > 1.5 && !still && speed > 0 && !open && mode.type === 'play' && hintDue(zoo, gs)) {
      guideCheck = 0;
      const id = nextHint(zoo, analyse(zoo), gs);
      if (id) sayHint(id);
    }
  }
  applyGuide();
  applyFlip();
  applyTurn();
  setAmbience(zoo.extra.b5.music);

  // ----- start -----

  setDateSource(() => new Date());
  bars();
  drawSpeed();
  resize();
  frame = requestAnimationFrame(loop);
  if (zoo.extra.offer) setTimeout(() => { if (!disposed && !open && zoo.extra.offer) offerPanel(fb); }, 3000);
  touched();
  const aotdTimer = setTimeout(() => { if (!disposed && mode.type === 'play' && !open) aotdToast(); }, 2500);
  if (readFailed) setTimeout(() => { if (!disposed) showToast('zoo-no', pic('warning', 'toast-pic'), ui('ndReadFail')); }, 600);

  const snapshot = () => {
    const l = L();
    const an = analyse(zoo);
    return {
      mode: mode.type,
      speed,
      brush: mode.type === 'brush' ? { ...mode.brush, shape: mode.shape } : null,
      placing: mode.type === 'place' ? mode.kind : mode.type === 'animal' ? mode.sp : null,
      turned: mode.type === 'place' ? mode.f : null,
      facing: mode.type === 'place' ? mode.r : null,
      dollars: zoo.dollars,
      stars: zoo.stars,
      bestStars: zoo.bestStars,
      score: Math.round(zoo.score * 10) / 10,
      day: zoo.day,
      minute: Math.round(zoo.minute),
      price: zoo.price,
      worth: an.worth,
      perDay: an.perDay,
      land: [...zoo.land],
      items: zoo.items.map((i) => ({ ...i })),
      animals: zoo.animals.map((a) => ({ id: a.id, sp: a.sp, x: a.x, y: a.y, food: Math.round(a.food), health: Math.round(a.health), happy: Math.round(a.happy), baby: a.baby })),
      visitors: zoo.visitors.length,
      arrivals: arrivalsState(zoo),
      mood: summarise(zoo),
      bubbles: zoo.visitors.filter((v) => v.thoughtLeft > 0).length,
      guestList: zoo.visitors.slice(0, 60).map((v) => ({ id: v.id, name: v.name, kind: v.kind, role: v.role, gid: v.gid, face: v.face, mood: Math.round(v.mood), need: topNeed(v), thought: v.thought ?? null, act: actOf(zoo, v), x: v.x, y: v.y })),
      staff: zoo.staff.map((s) => ({ id: s.id, kind: s.kind, wage: s.wage, x: s.x, y: s.y, lvl: levelOf(s), xp: Math.round(s.xp ?? 0), train: s.train ?? 0 })),
      exhibits: l.exhibits.map((e) => ({ id: e.id, tiles: e.tiles.length, gates: e.gates.length, open: e.open.length, views: l.views.get(e.id)?.length ?? 0, shelters: e.shelters, plants: e.plants, water: e.water, items: e.items.length })),
      ghostOn: Boolean(ghost),
      goals: [...zoo.goals],
      hints: [...zoo.hints],
      strike: zoo.strike,
      selected,
      zoom: cam.zoom,
      undo: hist.size, redo: hist.canRedo,
      stats: { ...zoo.stats },
      name: zoo.name,
      missions: [...zoo.missions],
      mission: currentMission(zoo)?.id ?? null,
      aotdDay: zoo.aotdDay,
      season: seasonOf(zoo.day),
      weather: weatherOf(zoo, zoo.day),
      showOn: Boolean(showOn(zoo)),
      kinds: l.exhibits.map((e) => e.kind),
      sick: zoo.animals.filter((a) => a.ill).length,
      facts: an.facts,
      paths: Object.keys(zoo.paths).length,
      fences: Object.keys(zoo.fences).length,
      costs: costsPerDay(zoo),
      learned: zoo.stats.learned,
      logo: { ...zoo.logo },
      theme: zoo.theme,
      logoHex: logoHex(zoo),
      themeName: themeOf(zoo).id,
      pages: bookCount(zoo),
      best: { ...zoo.best },
      treats: JSON.parse(JSON.stringify(zoo.treats)),
      firstPen: zoo.firstPen,
      band: zoo.band,
      daily: JSON.parse(JSON.stringify(zoo.daily)),
      stickersGiven: [...zoo.stickers],
    };
  };
  hook().zoo = snapshot;
  hook().zooApi = {
    /** (tests) batch 6a: opening a pen card, moving a pen with the finger or by number, and the wall */
    b6a: {
      move: (exId: number) => { startMove(exId); return mode.type === 'movepen'; },
      spot: () => (mv.active() ? { ...mv.spot(), why: mv.why(), lifted: mv.scene()?.lift.tiles.length ?? 0 } : null),
      setSpot: (ox: number, oy: number, rot = 0) => { mv.setSpot({ ox, oy, rot }); bars(); return mv.why(); },
      commit: () => { commitMove(); return mode.type; },
      mode: () => mode.type,
      sceneFences: () => { const sc = mv.scene(); return sc ? Object.keys(sc.zoo.fences).length : -1; },
    },
    /** (tests) needs batch: the checklists, the "This animal needs" panel, the ready pen and the Move mode */
    needs: {
      animal: (id: number) => animalNeeds(zoo, id)?.rows.map((r) => ({ id: r.id, state: r.state, fix: r.fix.kind, price: r.price })) ?? null,
      pen: (exId: number) => penNeeds(zoo, exId).map((k) => ({ sp: k.sp.id, n: k.animals.length, rows: k.rows.map((r) => ({ id: r.id, state: r.state, fix: r.fix.kind, price: r.price })) })),
      panel: (sp: string) => needsUi.speciesPanel(sp, false),
      ready: (sp: string) => { const x = speciesOf(sp); if (!x) return null; const r = readyPen(zoo, x); return { at: r.at, cost: r.cost, why: r.why, side: r.spec.side, fence: r.spec.fence, ground: r.spec.ground, level: r.spec.level, items: r.spec.items, food: r.spec.food }; },
      move: (sel?: MoveSel) => { startMoveMode(sel ?? null); return mode.type; },
      moveState: () => (mode.type === 'moveitem' ? { sel: mode.sel, at: mode.at, f: mode.f, r: mode.r, drag: mode.drag, why: mode.sel ? mvWhy() : null, ghost: ghost ? { ...ghost } : null } : null),
      commitMove: () => { commitMoveItem(); return mode.type; },
      placeIn: (kind: string, exId: number) => { startPlace(kind, exId); return mode.type === 'place' ? { x: mode.x, y: mode.y } : null; },
      dbg: () => ({ open: Boolean(open), pointers: pointers.size, moved, start: Boolean(start), hold: Boolean(mvHold), mode: mode.type }),
      area: (a?: string) => { if (a !== undefined) openArea((a || null) as Area | null); return area; },
      camera: (on?: boolean) => { if (on !== undefined) setCamera(on); return !zooms.hidden; },
    },
    /** (tests) zoo ux: the fence card, the bigger / smaller mode and the food card */
    zux: {
      fenceCard: (id: number) => zux.fenceCard(id),
      feedCard: (id: number) => zux.feedCard(id),
      fit: (id: number, kind: FitKind) => { startFit(id, kind); return mode.type; },
      fitState: () => (mode.type === 'penfit' ? { id: mode.id, side: mode.side, kind: mode.kind, preview: preview ? preview.tiles.length : 0, ok: preview ? preview.ok : null } : null),
      commitFit: () => { commitFit(); return mode.type; },
      mode: () => mode.type,
      facts: (sp: string) => { const x = speciesOf(sp); return x ? factsOf(x).map((f) => factText(f, lang())) : []; },
      /** the pen that has a tile of ground, and the tiles of a pen's fence (not the gates) */
      penAt: (x: number, y: number) => { const l = L(); return inside(l, x, y) ? l.ex[idx(l, x, y)] : -1; },
      wall: (id: number) => { const l = L(); const e = l.exhibits[id]; return e ? wallTiles(zoo, l, e).filter((k) => !zoo.fences[k]?.gate).map((k) => k.split(',').map(Number)) : []; },
    },
    screenOf: (tx: number, ty: number) => {
      const r = canvas.getBoundingClientRect();
      const s = toScreen(cam, size, tx + 0.5, ty + 0.5);
      return { x: r.left + s.x, y: r.top + s.y };
    },
    screenOfAt: (x: number, y: number) => {
      const r = canvas.getBoundingClientRect();
      const s = toScreen(cam, size, x, y);
      return { x: r.left + s.x, y: r.top + s.y };
    },
    screenOfAnimal: (id: number) => {
      const an = zoo.animals.find((q) => q.id === id);
      if (!an) return null;
      const r = canvas.getBoundingClientRect();
      const spot = tankSpot(an);
      const s = spot ? toScreenView(cam, size, spot.x, spot.y) : toScreen(cam, size, an.x, an.y);
      return { x: r.left + s.x, y: r.top + s.y - (spot ? spot.z + spot.up : 12) * cam.zoom };
    },
    look: (tx: number, ty: number, zoom = 1) => {
      const c = isoOf(tx + 0.5, ty + 0.5);
      cam = { x: c.x, y: c.y, zoom: clampZoom(zoom) };
    },
    step: (seconds: number) => {
      react(fastForward(zoo, seconds));
      bars();
    },
    still: (on: boolean) => {
      still = on;
    },
    /** (tests) puts a party at the gate, with some fields changed for every member (e.g. { bladder: 95 }) */
    guests: (kind: GuestKind | undefined, patch: Partial<ZooVisitor> = {}) => {
      const party = newParty(zoo, kind);
      for (const v of party) Object.assign(v, patch);
      zoo.visitors.push(...party);
      return party.map((v) => v.id);
    },
    /** (tests) puts a guest on a tile (the middle of it) */
    place: (id: number, tx: number, ty: number) => {
      const v = zoo.visitors.find((x) => x.id === id);
      if (v) { v.x = tx + 0.5; v.y = ty + 0.5; v.route = []; v.busy = 30; }
    },
    save: () => save(),
    give: (n: number) => {
      zoo.dollars += n;
      dirty = true;
      bars();
    },
    raw: () => JSON.parse(JSON.stringify({ ...zoo, visitors: zoo.visitors.length })),
    clock: (minute: number) => {
      zoo.minute = minute;
    },
    /** (tests) runs one of the zoo actions on the zoo, e.g. act('paint', brush, tiles) */
    act: (name: string, ...args: unknown[]) => {
      const f = (ACTIONS as unknown as Record<string, (z: Zoo, ...a: unknown[]) => { ok: boolean; why?: string }>)[name];
      const r = f(zoo, ...args);
      touched();
      bars();
      return r && typeof r === 'object' ? { ok: r.ok, why: r.ok ? undefined : r.why } : { ok: true, why: undefined };
    },
    /** (tests) replaces the zoo by a saved one */
    load: (raw: unknown) => {
      const z = mend(raw);
      const rev = zoo.rev;
      for (const k of Object.keys(zoo)) delete (zoo as unknown as Record<string, unknown>)[k];
      Object.assign(zoo, z);
      // (7a: a test zoo that claims stars but has no XP is read like an older save: it gets the level that its stars and things are worth)
      if (zoo.extra.b7a.xp === 0 && zoo.bestStars > 1) { zoo.extra.b7a.mapped = false; mapOldSave(zoo); }
      // (the revision only goes up, so that the cached layout of an earlier zoo is never taken for this one)
      zoo.rev = rev + 1;
      resetEvents(zoo);
      resetB4(zoo);
      touched();
      bars();
    },
    /** (tests) milliseconds to draw the zoo n times as it is now */
    bench: (n: number) => {
      const t1 = performance.now();
      for (let i = 0; i < n; i++) paintFrame();
      return (performance.now() - t1) / n;
    },
    camera: (x: number, y: number, zoom: number) => {
      const c = isoOf(x, y);
      cam = { x: c.x, y: c.y, zoom: clampZoom(zoom) };
    },
    /** (tests) what a tap at a page position would pick */
    pickAt: (px: number, py: number) => {
      const r = canvas.getBoundingClientRect();
      return pick(px - r.left, py - r.top);
    },
    /** (tests) the ids of all species, and what a thing costs */
    theme: (id: string) => { const ok = setTheme(zoo, id); touched(); return ok; },
    speciesIds: () => SPECIES.map((x) => x.id),
    itemPrice: (kind: string) => ITEM.get(kind)?.price ?? 0,
    dayLength: DAY_SECONDS,
    /** (tests) starts an event as the parents' "Try event" button does */
    preview: (what: Preview) => { react(runPreview(zoo, what)); return currentHoliday(); },
    /** (tests) what the guests could say now: the id of the sentence of a guest */
    fb: () => ({ phase: phaseOf(zoo), extra: JSON.parse(JSON.stringify(zoo.extra)), holiday: currentHoliday(), eggs: eggsOf(zoo).map((e) => ({ x: e.x, y: e.y })) }),
    /** (tests) the meerkat guide: what it shows now, tapping it, switching it, and asking for a hint */
    guide: {
      state: () => ({ on: zoo.extra.guide, id: guideNow, text: guideText.textContent ?? '', shown: !guideBubble.hidden, box: !guideBox.hidden }),
      tap: () => guideTap(),
      set: (on: boolean) => setGuide(on),
      /** forget the rate limit, so that the next hint is given at the next check */
      ready: () => { gs.at = -1e9; guideCheck = 9; },
    },
    /** (tests) the flipped view: whether it is on, and turning it on or off */
    flip: { on: () => zoo.extra.flip, set: (on: boolean) => setFlipView(on), shown: () => flipped() },
    /** (tests) the turn view: how many quarter turns it is turned, turning it, the camera's place in the zoo, and the turned copy's tile of a tile */
    turn: {
      now: () => turnNow(),
      saved: () => zoo.extra.turn,
      set: (k: number) => setTurnView(k, false),
      by: (d: number) => turnBy(d),
      cam: () => ({ ...cam }),
      centre: () => centreOf(cam),
      ghost: () => (ghost ? { ...ghost } : null),
    },
    /** (tests) what the last frame drew for the weather */
    weatherDrawn: () => ({ ...weatherDrawn }),
    /** (tests) the meerkat's wardrobe: opening the panel */
    wardrobe: () => openWardrobe(),
    /** (tests) batch 3: the card album and the sound game, an animal's age, the saved extras */
    b3: {
      cards: (id?: string) => openCards(id),
      sounds: () => openSounds(),
      setAge: (id: number, age: number) => { const a = zoo.animals.find((x) => x.id === id); if (a) { a.age = age; a.baby = age < 3; touched(); } },
      name: (id: number) => namePanel(id),
      card: (id: number) => animalCard(id),
      item: (id: number) => itemCard(id),
      state: () => JSON.parse(JSON.stringify(zoo.extra.b3)),
      cheer: () => { for (const a of zoo.animals) { a.happy = 100; a.health = 100; a.food = 100; a.dirt = 0; } },
    },
    /** (tests) batch 4: requests, litter, training, the happiness parts, the pet corner and the school trip */
    b4: {
      ask: (id: number, kind: ReqKind, sp?: string) => { const v = zoo.visitors.find((x) => x.id === id); if (!v) return null; const q = addRequest(zoo, v, kind, sp); return { kind: q.kind, left: q.left }; },
      requests: () => openRequests(zoo).map((r) => ({ id: r.id, kind: r.req.kind, sp: r.req.sp ?? null, ack: r.req.ack, left: Math.round(r.req.left) })),
      tapGuest: (id: number) => { const v = zoo.visitors.find((x) => x.id === id); return v ? answerTap(panelCtx, b4Hooks, v) : false; },
      pending: (id: number) => requestOf(zoo, id)?.kind ?? null,
      tapGuestRaw: (id: number) => tapGuest(zoo, id),
      litter: () => ({ tiles: litterTiles(zoo), keys: Object.keys(zoo.litter) }),
      addLitter: (x: number, y: number) => { zoo.litter[`${x},${y}`] = 1; },
      pickLitter: (k: string) => pickLitter(zoo, k, dayNumber(new Date())),
      train: (id: number) => { const r = trainStaff(zoo, id); touched(); bars(); return r; },
      canTrain: (id: number) => { const s = zoo.staff.find((x) => x.id === id); return s ? canTrain(zoo, s) : 'nobody'; },
      setLevel: (id: number, lvl: number, xp = 0) => { const s = zoo.staff.find((x) => x.id === id); if (s) { s.lvl = lvl; s.xp = xp; } },
      happy: () => happinessParts(zoo, L()).map((p) => ({ id: p.id, value: p.value, tone: p.tone })),
      safety: () => safetyOf(zoo, L()),
      pet: (exId: number) => { const ex = L().exhibits[exId]; return ex ? { ...petInfo(zoo, L(), ex), ready: petInfo(zoo, L(), ex).ready.length, resting: petInfo(zoo, L(), ex).resting.length } : null; },
      trip: () => { const k = tripTask(zoo); return k ? { need: k.need, seen: k.seen.size, asked: k.asked, answered: k.answered } : null; },
      tripPanel: () => tripPanel(panelCtx, b4Hooks),
      tripForce: () => { const k = tripTask(zoo); if (!k) return false; for (const x of SPECIES.slice(0, k.need)) k.seen.add(x.id); tripSee(zoo, analyse(zoo), 0); bars(); return true; },
      happyPanel: () => moodPanel(),
      staffPanel: () => staffPanel(),
      staffCard: (id: number) => { selected = { type: 'staff', id }; staffCard(id); },
      exhibit: (id: number) => { selected = { type: 'exhibit', id }; exhibitCard(id); },
      state: () => JSON.parse(JSON.stringify(zoo.extra.b4)),
    },
    /** (tests) batch 5: the extras page and its panels, the saved numbers, the ambience and the helicopter */
    b5: {
      extras: () => extrasPanel(panelCtx, b5Hooks),
      open: (id: string) => ({ shop: shopPanel, safari: safariPanel, train: trainPanel, zones: zonesPanel, themes: themesPanel, music: musicPanel, tours: toursPanel, hospital: hospitalPanel, habitats: habitatPanel } as Record<string, (c: PanelCtx, h: B5Hooks) => void>)[id]?.(panelCtx, b5Hooks),
      habitats: (seed = 7) => { let x = seed >>> 0 || 1; habitatPanel(panelCtx, b5Hooks, () => { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; }); },
      state: () => JSON.parse(JSON.stringify(zoo.extra.b5)),
      ambience: () => ambienceState(),
      heli: () => b5Hooks.heli(),
      heliOn: () => heliAt !== null,
      scene: () => b5Scene(),
    },
    /** (tests) restyle A: the pins over the pens (what they show and where), and a way to make the animals hungry or ill */
    ra: {
      pins: () => { syncPins(); return [...pinEls.values()].map((v) => { const r = v.el.getBoundingClientRect(); return { kind: v.pin.kind, ex: v.pin.ex, hidden: v.el.hidden, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), w: Math.round(r.width), h: Math.round(r.height) }; }); },
      need: (what: 'food' | 'clean' | 'sick' | 'none', exId?: number) => {
        const l = L();
        for (const a of zoo.animals) {
          if (exId !== undefined && l.exhibits[exId] && !animalsIn(zoo, l, l.exhibits[exId]).includes(a)) continue;
          a.food = what === 'food' ? 10 : 100; a.dirt = what === 'clean' ? 90 : 0; a.health = what === 'sick' ? 40 : 100; if (what !== 'sick') delete a.ill;
        }
        syncPins();
      },
    },
    /** (tests) batch 7a: the pins, the care games, the level-up card and a way to give the zoo's XP, pay a till and drain the equipment */
    b7a: {
      pins: () => { b7.sync(); return [...document.querySelectorAll<HTMLElement>('.b7-pin')].map((e) => { const r = e.getBoundingClientRect(); return { key: e.dataset.key ?? '', kind: e.dataset.pin ?? '', hidden: e.hidden, x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), w: Math.round(r.width), h: Math.round(r.height) }; }); },
      sync: () => b7.sync(),
      cleanPen: (exId: number) => b7.cleanPen(exId, () => exhibitCard(exId)),
      playGame: (animalId: number) => { const a = zoo.animals.find((x) => x.id === animalId); if (a) b7.debug.playGame(a, () => animalCard(animalId)); },
      levelPanel: () => b7.levelPanel(),
      animalCard: (id: number) => animalCard(id),
      itemCard: (id: number) => itemCard(id),
      exhibitCard: (id: number) => exhibitCard(id),
      pricePanel: () => pricePanel(),
      buildMenu: (cat: string) => buildMenu(cat as Cat),
    },
    /** (tests) batch 7b: the panels and the actions that the new screens call */
    b7b: {
      breed: (animalId: number) => b7b.breedPanel(animalId),
      family: (animalId: number) => b7b.familyPanel(animalId),
      album: (page?: number) => b7b.albumPanel(page as 1 | 2 | 3 | undefined),
      visitor: () => b7b.visitorPanel(),
      grow: (exId: number, side: string) => b7b.debug.doGrow(exId, side as 'N', () => exhibitCard(exId)),
      shrink: (exId: number, side: string) => b7b.debug.doShrink(exId, side as 'N', () => exhibitCard(exId)),
      claim: (id: string) => { const c = COLLECTION.get(id); if (c) b7b.debug.claimIt(c); },
      place: (i: number) => b7b.debug.placePanel(i),
      animalCard: (id: number) => animalCard(id),
      itemCard: (id: number) => itemCard(id),
      exhibitCard: (id: number) => exhibitCard(id),
      sync: () => syncB7b(zoo),
    },
    /** (tests) taps the card of a guest */
    guestCard: (id: number) => visitorCard(id),
    tileAtScreen: (px: number, py: number) => {
      const r = canvas.getBoundingClientRect();
      return fromScreen(cam, size, px - r.left, py - r.top);
    },
  };

  return {
    el,
    dispose() {
      disposed = true;
      clearTimeout(aotdTimer);
      cancelAnimationFrame(frame);
      watcher?.disconnect();
      window.removeEventListener('pagehide', leaving);
      document.removeEventListener('visibilitychange', leaving);
      if (dirty) void save();
      close();
      delete hook().zoo;
      stopAmbience();
      delete hook().zooApi;
      delete hook().zooPreview;
      setDateSource(null);
      setHolidayOverride(null);
      setFlip(false);
      setTurn(0);
    },
  };
}

export { ITEMS };
export { lang, ui };
